# Initial identity and catalog schema handoff

I02 schema design for [issue #44](https://github.com/mdnuruzzamannirob/shaaj/issues/44). The models below specify
the first migration boundaries and their physical mappings. The [database design](database-design.md) retains the
full entity and lifecycle catalog. Each runtime feature ships its own reviewed migration.

## Physical mapping

Single-column IDs use PostgreSQL `uuid` with `DEFAULT gen_random_uuid()` and Prisma
`String @id @default(dbgenerated("gen_random_uuid()")) @db.Uuid`. Map camel-case properties to snake-case columns
with `@map` and models to existing design table names with `@@map`. Use `DateTime @db.Timestamptz(3)` for
UTC instants, `String @db.Text` for text, `BigInt` for signed 64-bit minor units and `Boolean` for flags.
Apply `@unique` and `@@unique` through migrations. Required ownership/history relations use
`onDelete: Restrict, onUpdate: Restrict`. Add reviewed SQL migrations for CHECK constraints and keep those
constraints under integration test. See [PostgreSQL constraints](https://www.postgresql.org/docs/current/ddl-constraints.html).

| Model and table | Key and physical constraints | Lifecycle and application boundary |
| --- | --- | --- |
| User / `users` | UUID PK. Required unique `email_normalized`; required `password_hash` and `status`. Optional `email_verified_at`. | Application normalizes identity before lookup/write and validates status transitions. Preserve the approved Argon2id policy and withhold credential fields from response projections and logs. |
| Customer / `customers` | UUID PK. Required unique UUID `user_id` referencing users; required `full_name` and `phone`. | Own-resource profile changes update this record. Orders retain separately captured snapshots. Guest checkout does not require a customer row. |
| StaffProfile / `staff_profiles` | UUID PK. Required unique UUID `user_id` referencing users; required `display_name` and separate staff `status`. | Staff audience and privilege derive from the current staff record and approved grants. Creation of a profile alone grants no privilege. |
| AuthToken / `auth_tokens` | UUID PK; required user FK, `purpose`, unique `token_hash`, `expires_at`; optional `consumed_at`. Index `(user_id, purpose)` for lifecycle maintenance. | Consume by digest, purpose, unconsumed state and unexpired time in the same transaction as updating identity. Only a successful guarded update permits the effect. |
| Session / `sessions` | UUID PK; required user FK, unique `token_hash`, `audience`, `expires_at`; optional `revoked_at`, `mfa_verified_at`. Index `(user_id, audience)` and expiry. | Resolve current audience and authorization on protected requests. Keep raw opaque tokens in their transport boundary and revoke sessions in the relevant identity transition. |
| Category / `categories` | UUID PK; optional restrictive self-FK `parent_id`; required name, slug and status. Index parent. | Adopt a global category slug candidate for the initial route model. The owning service serializes reparent operations and checks ancestor chains. A self-FK alone does not prevent cycles. |
| Collection / `collections` | UUID PK; required name, unique slug and status; optional description. | Publication and archival follow the catalog lifecycle. Draft membership never becomes public by association alone. |
| Product / `products` | UUID PK; required category FK, unique product code and slug; required name, description and status; optional fabric; `created_at DEFAULT now()`. Index category. | Publish with reviewed completeness checks across product, variant and applicable media. Archive to preserve references. Selling price belongs to the variant. |
| ProductCollection / `product_collections` | Composite `@@id([productId, collectionId])`, restrictive FKs to product and collection. Reverse index `(collection_id, product_id)`. | Owning catalog operation removes memberships explicitly. |
| Variant / `variants` | UUID PK; required product FK, unique SKU, `@@unique([productId, optionKey])`; required `active`; SQL `CHECK (selling_price_minor > 0)`. | Keep SKU and option combination stable for historical references. Check attribute membership in the catalog transaction. Prisma carries exact minor units as `BigInt`; serialize the wire value as a decimal string. |

## Migration order and decisions

1. **Registration and customer profile (BL-011/014).** Include user, customer and email proof tables. Confirm registration
   fields against the required customer columns, canonical email rules, verified and disabled status codes, proof TTL
   and outbox intent with the owning contracts. Create the normalized-email unique constraint before accepting writes.
   Integrate notification failure handling through BL-079. Verification only commits after a successful purpose-scoped
   token consume. Exercise concurrent registration, wrong purpose, expiry and replay. Store password hashes according
   to the project's Argon2id decision and benchmark settings before public auth. [Security design](security-design.md) ·
   [OWASP password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
2. **Customer sessions and recovery (BL-012/013).** Add session indexes with the first session migration. Reuse
   purpose-scoped proof storage for recovery. Resolve token transport, sequence, expiry and audience contracts in
   SPIKE-006. Coordinate the login outcome with BL-039. A reset and its applicable session revocations use one
   transaction. Test expiry, replay, revocation and customer/staff audience separation.
3. **Staff identity and authority (BL-015–017).** Add staff profiles before staff-specific enrollment is implemented.
   Review encrypted MFA secret storage, single-use recovery and key management separately. Add role and approval
   tables when the corresponding grants and lifecycle decisions are approved. Exclude candidate grants from seeds and
   keep pending privileged APIs fail-closed. Review the permission map and separation of duties with
   [Authorization](../03-system-analysis/authorization.md).
4. **Catalog base (BL-018–024).** Migrate categories and collections before products, then variants and membership.
   Review the global slug candidate and precise slug/name bounds, stable attribute-value identifiers, option key
   canonicalization and lifecycle codes before the relevant migration. Use the same stable attribute ordering when
   constructing option keys on create and update. Test cycle denial at the serialized service boundary, uniqueness,
   positive money, prohibited deletes and publication eligibility. Keep storage and attachment grants under their
   respective catalog and storage issues.

Rehearse each migration on an empty database and against the previously applied migration baseline. Keep
generated client validation, migration deployment, scoped PostgreSQL checks and application authorization tests
as separate evidence. The handoff defines mapping and migration order. Production credentials, grants, data
migrations and feature activation remain with their gated implementation PRs.

## Candidate constraint rehearsal

On a clean disposable PostgreSQL 18.7 database, a synthetic SQL fixture exercised native UUID defaults, normalized
email uniqueness, restrictive deletion with a referenced proof, purpose-scoped token consumption, expired-token
rejection and replay, variant option-key uniqueness and the positive minor-unit price check. The restrictive delete
reported SQLSTATE `23001` on this server. The fixture used a reduced schema and was removed with its container.
Prisma migration generation and feature-level behavior remain in their implementation PRs.


## SPIKE-006 verification

[Issue #53](https://github.com/mdnuruzzamannirob/shaaj/issues/53) tested opaque digest lookup, audience separation,
expiry, revocation, successful factor enrollment, invalid factor denial, atomic retirement of a provisional
staff credential, and current scoped grant lookup. A synthetic grant allows only the fixture's own scope.
An unrelated scope and unresolved grant both fail. Removing the live grant or revoking the session prevents
access on the next check. The fixture passed on PostgreSQL 18.7 and runs in the protected CI database job.

The factor uses a synthetic RFC 6238 test secret. No production issuer, credential store or route is
registered by this spike. Owner-approved privileged bootstrap, independent approval identity, the final role
matrix and recovery/re-enrollment procedures remain gates for BL-015–017. Customer login integration with
BL-039 and notification durability through BL-079 remain separate implementation dependencies.

## BL-011 registration core

The registration migration adds the user, customer and proof records. The core normalizes email, name and the
local phone representation, stores salted Argon2id password hashes, and commits the records together with a
transaction-scoped verification-intent writer. A duplicate registration returns the same core acknowledgement.
Email ownership changes only after atomically consuming an unexpired proof with the matching purpose. Tokens
are represented by digests in the identity tables.

The PostgreSQL integration check covers concurrent duplicates, Bengali NFC text, invalid input, one-time proof
consumption, expiry, purpose, and rollback when the intent writer fails. Public endpoints and durable notification
outage/recovery acceptance remain open until BL-079 supplies the actual delivery path. The test writer exists
only in the integration check. Password hashing uses the OWASP Argon2id minimum configuration as an initial
candidate; benchmark the intended deployment before public endpoint activation.

## BL-012 customer session core

The session migration stores only token digests. Customer issuance validates the current verified account and
customer profile, checks the stored password hash, and rechecks the credential under the account row lock before
creating a customer-audience session. Resolution checks expiry, current account eligibility and audience.
Logout revokes only a matching customer session and can be repeated safely.

The PostgreSQL integration check covers verified login, invalid credentials, unverified and disabled accounts,
revocation, expiry and staff-audience isolation. Cookie transport, abuse controls and the real guest-cart merge
outcome remain public login acceptance. BL-039 stays outside the current EP-003 implementation scope.

## BL-013 password lifecycle core

Recovery looks up an eligible customer without changing the acknowledgement shape. The intended delivery is
written through the same transactional boundary as the proof. Verified reset and authorized password change
replace the credential and revoke sessions and outstanding reset proofs together. The database guards proof
purpose, expiry and consumption. A password change also requires a current customer-audience session and
verification of the old credential.

The PostgreSQL check covers known and unknown recovery acknowledgement, wrong-purpose/expired proof,
concurrent reuse, reset invalidation of sibling proofs, and session revocation after reset or change.
Public abuse controls and timing evidence, endpoints and BL-079 durable recovery notifications remain open.

## BL-014 own-profile core

The core projects only the customer's ID, email, name and phone. The current customer session selects the
account. An update permits only name and phone and rechecks the session under row locks before writing.
Profile changes never update order records. The integration fixture verifies ownership and validation,
revoked-session denial, and unchanged synthetic order-time contact fields. Verify the actual order
snapshot through checkout and the HTTP profile contract when its session transport is enabled.

## BL-015 staff session boundary

The staff core authenticates active staff separately. Password proof issues a short-lived provisional
credential that cannot resolve to a staff principal. Successful proof from the injected active-factor
port retires that credential and issues a fresh MFA-assured session in one PostgreSQL transaction.
Resolution rechecks staff activity, account state, audience, MFA and revocation.

The PostgreSQL test uses a synthetic factor verifier. It covers invalid and racing challenges, expiry,
disabled staff, revoked sessions and customer/staff isolation. The runtime factor store, bootstrap,
recovery and public transport remain gated. An unconfigured verifier or a provisional credential
does not authorize protected staff operations.

## BL-016 scoped staff authorization

The authorization core intersects an explicit server-side action allowlist with the current staff account,
MFA session and role associations. It requires a resource/state check inside the same transaction as
the action. The data-access locks serialize protected effects with current membership and permission
revocation. The PostgreSQL test observes that an overlapping permission removal waits for an earlier
authorized transaction and that the next call is denied.

Only synthetic grants are used in the test. Persisted role associations do not activate candidate actions.
The affected operations still need the owner-approved action matrix, resource-specific policy and public
MFA acceptance before deployment.

## BL-017 staff lifecycle and approval storage

The approval migration stores action, target and independent actor references. PostgreSQL rejects an
approved record without an approver and rejects requester self-approval. This storage creates no roles,
assignments, owner bootstrap or authority to apply an approval.

The staff lifecycle core uses the approved staff lifecycle action family and a mandatory target policy.
Authorized deactivation and staff-session revocation commit with a transactional audit writer. The
integration tests verify actor facts, wrong target denial, write rollback when auditing fails, and revoked
staff access. Separate approval grant/revoke commands and public activation stay gated by the owner
decisions in [Authorization §6.2](../03-system-analysis/authorization.md#62-privilege-scope-and-concurrency-decisions)
and by the production audit integration.

### BL-015 encrypted TOTP follow-up

The TOTP verifier uses an externally supplied 256-bit key, AES-GCM identity binding and a fresh nonce per
seal. It accepts a code from the current or previous 30-second step. A PostgreSQL row lock and the latest
used step prevent the same time step from elevating two provisional sessions. Enrollment proof is required
through the verified credential marker. The verifier does not provision a credential or choose a key.

The real factor fixture covers an RFC 6238 vector, randomized ciphertext, foreign identity/wrong key,
unverified credentials, invalid codes and a concurrent replay. Runtime enrollment/recovery authority,
key provisioning/rotation procedure and public activation stay gated.
[RFC 6238](https://www.rfc-editor.org/rfc/rfc6238)

### BL-011 resend follow-up

Resend and verification take the same pending-account row lock. A resend invalidates the prior verification
proof and records its replacement in the same transaction as the intended notification. Failure of the
intent writer leaves the previous proof valid. The protected PostgreSQL check verifies rotation,
prior-proof denial, no additional proof for a verified or unknown account, and rollback. Public resend
abuse controls and durable BL-079 dispatch remain acceptance gates.

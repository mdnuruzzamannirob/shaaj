-- CreateTable
CREATE TABLE "privileged_approvals" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "requested_by" UUID NOT NULL,
    "approved_by" UUID,
    "action" TEXT NOT NULL,
    "target_id" UUID NOT NULL,
    "status" TEXT NOT NULL,

    CONSTRAINT "privileged_approvals_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "privileged_approvals_target_id_action_status_idx" ON "privileged_approvals"("target_id", "action", "status");

-- AddForeignKey
ALTER TABLE "privileged_approvals" ADD CONSTRAINT "privileged_approvals_requested_by_fkey" FOREIGN KEY ("requested_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;

-- AddForeignKey
ALTER TABLE "privileged_approvals" ADD CONSTRAINT "privileged_approvals_approved_by_fkey" FOREIGN KEY ("approved_by") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE RESTRICT;

-- Enforce separation of duties even if a future approval path writes directly.
ALTER TABLE "privileged_approvals"
    ADD CONSTRAINT "privileged_approvals_separate_actor"
    CHECK ("approved_by" IS NULL OR "approved_by" <> "requested_by");

ALTER TABLE "privileged_approvals"
    ADD CONSTRAINT "privileged_approvals_approved_actor_required"
    CHECK ("status" <> 'approved' OR "approved_by" IS NOT NULL);

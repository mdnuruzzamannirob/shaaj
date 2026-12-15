#!/usr/bin/env bash
set -euo pipefail

workspace="$(pwd)"
log_dir="$(mktemp -d)"
web_pid=
api_pid=

cleanup() {
  if [[ -n "$web_pid" ]]; then kill "$web_pid" 2>/dev/null || true; fi
  if [[ -n "$api_pid" ]]; then kill "$api_pid" 2>/dev/null || true; fi
  rm -rf -- "$log_dir"
}
trap cleanup EXIT

wait_http() {
  local url="$1"
  local log="$2"
  for _ in {1..30}; do
    if curl --silent --fail --max-time 2 "$url"; then return; fi
    sleep 1
  done
  cat "$log" >&2
  return 1
}

cd "$workspace/apps/web"
node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 4300 > "$log_dir/web" 2>&1 &
web_pid=$!
cd "$workspace/apps/api"
PORT=4400 node dist/main.js > "$log_dir/api" 2>&1 &
api_pid=$!

wait_http http://127.0.0.1:4300 "$log_dir/web" > /dev/null
health="$(wait_http http://127.0.0.1:4400/api/v1/health "$log_dir/api")"
[[ "$health" == '{"status":"ok"}' ]]
echo "Built web and API responded successfully"

expect_startup_failure() {
  local expected="$1"
  shift
  local status=0
  timeout 10s env "$@" PORT=4401 node dist/main.js > "$log_dir/invalid-config" 2>&1 || status=$?
  [[ "$status" == 1 ]]
  if ! grep -Fq "$expected" "$log_dir/invalid-config" ||
     grep -Fq 'foundation-test-secret' "$log_dir/invalid-config"; then
    echo "Startup error was missing or included a configuration value" >&2
    return 1
  fi
}
expect_startup_failure 'DATABASE_URL is required' DATABASE_URL=
expect_startup_failure 'DATABASE_URL must be a valid PostgreSQL URL' DATABASE_URL=foundation-test-secret
expect_startup_failure 'LIVE_TRANSACTIONS_ENABLED must be false' LIVE_TRANSACTIONS_ENABLED=true
echo "Missing database URL, invalid database URL, and live activation failed safely"

export function assertLiveTransactionsDisabled(
  value: string | undefined,
): void {
  if (value !== undefined && value !== 'false') {
    throw new Error('LIVE_TRANSACTIONS_ENABLED must be false');
  }
}

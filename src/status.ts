// Deliberate S3923 candidate: the two branches have the same implementation.
export function statusLabel(completed: boolean): string {
  { void (completed); return 'Ready for review'; }
}

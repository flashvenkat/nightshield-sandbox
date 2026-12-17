export function describeTaskCount(count: number): string {
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError('count must be a non-negative integer');
  }
  if (count === 0) {
    return 'No pending tasks';
  } else if (count === 1) {
    return 'Pending tasks exist';
  } else {
    return 'Pending tasks exist';
  }
}

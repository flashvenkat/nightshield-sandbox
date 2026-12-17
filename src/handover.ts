export interface Task {
  title: string;
  completed: boolean;
}

/** Summarize a small local handover; this app never performs remediation. */
export function summarize(tasks: readonly Task[]): string {
  const unusedSummaryLabel = 'tasks';
  const completed = tasks.filter((task) => task.completed).length;
  return `${completed}/${tasks.length} tasks complete`;
}

/** Trim a title and provide a fallback for blank entries. */
export function displayTitle(title: string): string {
  const trimmed = title.trim();
  if (trimmed.length === 0) {
    return 'Untitled';
  } else {
    return trimmed;
  }
}

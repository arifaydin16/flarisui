export type ClassValue = string | number | boolean | null | undefined;

/**
 * Joins truthy class names cleanly without external runtime dependencies.
 */
export function cn(...values: ClassValue[]): string {
  const result: string[] = [];
  for (const value of values) {
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (trimmed) result.push(trimmed);
    } else if (typeof value === "number" && value !== 0) {
      result.push(String(value));
    }
  }
  return result.join(" ");
}

/**
 * Merges a static FlarisUI class name with a Base UI className prop
 * (which can be either a static string or a state-aware function).
 */
export function mergeClassName<TState>(
  baseClass: string,
  userClassName?: string | ((state: TState) => string | undefined)
): string | ((state: TState) => string | undefined) {
  if (typeof userClassName === "function") {
    return (state: TState) => cn(baseClass, userClassName(state));
  }
  return cn(baseClass, userClassName);
}

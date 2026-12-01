export function cn(...values: unknown[]): string {
  const classes: string[] = [];

  for (const value of values) {
    if (typeof value === 'string' && value.length > 0) {
      classes.push(value);
    } else if (Array.isArray(value)) {
      const nested = cn(...value);
      if (nested) classes.push(nested);
    }
  }

  return classes.join(' ');
}

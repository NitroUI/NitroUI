export type ClassValue =
  string | number | bigint | boolean | null | undefined | ClassValue[] | Record<string, unknown>;

function toValue(input: ClassValue): string {
  if (typeof input === "string" || typeof input === "number") {
    return String(input);
  }

  if (Array.isArray(input)) {
    const parts: string[] = [];

    for (const item of input) {
      if (item) {
        const value = toValue(item);

        if (value) {
          parts.push(value);
        }
      }
    }

    return parts.join(" ");
  }

  if (input && typeof input === "object") {
    const parts: string[] = [];

    for (const key in input) {
      if (input[key]) {
        parts.push(key);
      }
    }

    return parts.join(" ");
  }

  return "";
}

export function clsx(...inputs: ClassValue[]): string {
  const parts: string[] = [];

  for (const input of inputs) {
    if (input) {
      const value = toValue(input);

      if (value) {
        parts.push(value);
      }
    }
  }

  return parts.join(" ");
}

export default clsx;

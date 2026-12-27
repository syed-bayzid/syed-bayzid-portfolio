import { ApiResponse, ContactInput, SkillLevel } from "@/types";

// FUNCTION: typed params + return type
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

// FUNCTION with default parameter
export function levelLabel(level: SkillLevel, short: boolean = false): string {
  const labels: Record<SkillLevel, string> = {
    [SkillLevel.Beginner]: "Beginner",
    [SkillLevel.Intermediate]: "Intermediate",
    [SkillLevel.Advanced]: "Advanced",
  };
  const label = labels[level];
  return short ? label.slice(0, 3) : label;
}

// GENERIC function: group any list by a key
export function groupBy<T, K extends string>(items: T[], getKey: (item: T) => K): Record<K, T[]> {
  return items.reduce((acc, item) => {
    const key = getKey(item);
    (acc[key] ??= []).push(item); // NULLISH assignment
    return acc;
  }, {} as Record<K, T[]>); // TYPE ASSERTION
}

// Validation returns a TUPLE: [isValid, errorMessage]
export function validateContact(input: Partial<ContactInput>): [boolean, string] {
  const name = input.name?.trim() ?? ""; // OPTIONAL CHAINING + NULLISH COALESCING
  const email = input.email?.trim() ?? "";
  const message = input.message?.trim() ?? "";

  if (name.length < 2) return [false, "Please enter your full name."];
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return [false, "Please enter a valid email address."];
  if (message.length < 10) return [false, "Message should be at least 10 characters."];
  if (message.length > 1000) return [false, "Message should be under 1000 characters."];
  return [true, ""];
}

// GENERIC helpers that build an ApiResponse<T> (UNION type)
export const ok = <T,>(data: T): ApiResponse<T> => ({ ok: true, data });
export const fail = (error: string): ApiResponse<never> => ({ ok: false, error });

// src/utils/validators.ts
export const isAlphanumeric = (value: string): boolean => /^[a-zA-Z0-9 ]+$/.test(value);

export const isEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const isPositiveNumber = (value: number | string): boolean =>
  typeof value === "number" && value > 0;
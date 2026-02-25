export function makeId(prefix = "") {
  return prefix + Math.random().toString(36).substring(2, 8);
}
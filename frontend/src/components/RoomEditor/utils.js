export function makeRequestId() {
  return `${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
}

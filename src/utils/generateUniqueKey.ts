export function generateUniqueId() {
  const timestamp = Date.now().toString(36);
  const randomString = Math.random().toString(36).substring(2, 8);
  const uniqueId = `${timestamp}5${randomString}`;

  return uniqueId;
}

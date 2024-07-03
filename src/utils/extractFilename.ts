export function extractFilename(url: string) {
  const decodedPath = decodeURIComponent(url);
  const urlParts = decodedPath.split("?");
  const pathPart = urlParts[0].split("/");
  const imageName = pathPart[pathPart.length - 1];
  return imageName;
}

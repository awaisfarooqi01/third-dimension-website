export const isVideo = (url: string) => {
  const videoExtensions = ["mp4", "webm", "ogg", "MP4", "WEBM", "OGG"];
  const parsedUrl = new URL(url);
  const extension = parsedUrl.pathname.split(".").pop();
  return extension ? videoExtensions.includes(extension) : false;
};

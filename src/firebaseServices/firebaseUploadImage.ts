import { getDownloadURL, getStorage, ref, uploadBytes } from "firebase/storage";
import { firebaseApp } from "./firebase";

const storage = getStorage(firebaseApp);

export const firebaseUploadImage = async (path: string, file: File) => {
  const date = Date.now();
  const imageRef = ref(storage, `${path}/${date}_${file.name}`);
  const res = await uploadBytes(imageRef, file);
  const url = await getDownloadURL(res.ref);
  return url;
};

import { deleteObject, ref, getStorage } from "firebase/storage";

const storage = getStorage();

export const firebasedelImage = async (path: string) => {
  const imageRef = ref(storage, path);
  return await deleteObject(imageRef);
};

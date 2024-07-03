import { doc, updateDoc } from "firebase/firestore";
import { db } from "./firebase";

export const firebaseUpdateDoc = async (
  path: string,
  docId: string,
  data: any
) => {
  const docRef = doc(db, path, docId);
  return await updateDoc(docRef, data);
};

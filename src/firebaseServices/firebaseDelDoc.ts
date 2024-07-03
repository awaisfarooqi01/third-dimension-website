import { doc, deleteDoc } from "firebase/firestore";
import { db } from "./firebase";

export const firebaseDelDoc = async (path: string, docId: string) => {
  const docRef = doc(db, path, docId);
  return await deleteDoc(docRef);
};

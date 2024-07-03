import { db } from "./firebase";
import { doc, getDoc } from "firebase/firestore";

export const firebaseGetDoc = async (path: string, docId: string) => {
  const docRef = doc(db, path, docId);
  const docSnap = await getDoc(docRef);
  return docSnap;
};

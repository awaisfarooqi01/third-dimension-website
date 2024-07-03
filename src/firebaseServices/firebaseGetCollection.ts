import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";

export const firebaseGetCollection = async (path: string) => {
  return await getDocs(collection(db, path));
};

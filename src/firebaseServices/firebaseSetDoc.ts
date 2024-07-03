import { doc, setDoc } from "firebase/firestore";
import { db } from "./firebase";

export const firebaseSetDoc = async (path: string, docId: string, data: unknown) => {
     return await setDoc(doc(db, path, docId), data);
}
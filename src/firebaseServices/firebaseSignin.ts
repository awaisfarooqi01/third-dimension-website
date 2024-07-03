import { signInWithEmailAndPassword } from "firebase/auth";
import { firebaseAuth } from "./firebase";

export function firebaseSignin(email: string, password: string) {
  return signInWithEmailAndPassword(firebaseAuth, email, password);
}

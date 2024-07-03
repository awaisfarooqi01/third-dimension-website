import { signOut } from "firebase/auth";
import { firebaseAuth } from "./firebase";

export async function firebaseSignoutUser() {
  try {
    await signOut(firebaseAuth);
  } catch (error) {
    throw new Error("Cannot Signout Something wrong");
  }
}

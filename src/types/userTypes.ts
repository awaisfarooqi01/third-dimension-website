import { User } from "firebase/auth";

export interface userState {
  user: User | null;
}

export type userActions = { type: "LOGIN"; payload: User } | { type: "LOGOUT" };

export interface UserContextProps {
  userState: userState;
  dispatchUser: React.Dispatch<userActions>;
}

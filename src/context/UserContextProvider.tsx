import { ReactNode, createContext, useReducer } from "react";
import { UserContextProps } from "../types/userTypes";
import { initialUserState, userReducer } from "../reducers/userReducer";

const defaultContext = {
    userState: initialUserState,
    dispatchUser: () => initialUserState
}

export const UserContext = createContext<UserContextProps>(defaultContext);

const UserContextProvider = ({ children }: { children: ReactNode }) => {
  const [userState, dispatchUser] = useReducer(userReducer, initialUserState);

  return (
    <UserContext.Provider value={{ userState, dispatchUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserContextProvider;

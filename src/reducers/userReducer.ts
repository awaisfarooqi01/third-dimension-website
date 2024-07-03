import { userActions, userState } from "../types/userTypes";
import {
  getItemFromLocalStore,
} from "../utils/localStore";

export const initialUserState: userState = {
  user: getItemFromLocalStore("user"),
};

export const userReducer = (state: userState, action: userActions) => {
  switch (action.type) {
    case "LOGIN":
      return {
        user: action.payload,
      };
    case "LOGOUT":
      return {
        user: null,
      };
    default:
      return state;
  }
};

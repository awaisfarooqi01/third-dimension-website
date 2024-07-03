export const handleLoginError = (error: unknown): string => {
  if (typeof error === "object" && error !== null && "code" in error) {
    switch (error.code) {
      case "auth/wrong-password":
        return "Invalid Password";

      case "auth/user-not-found":
        return "User not found";

      case "auth/too-many-requests":
        return "Too many requests";

      case "auth/invalid-email":
        return "Invalid Email";

      case "auth/network-request-failed":
        return "Network Error";

      case "auth/invalid-credential":
        return "Invalid Email or Password";

      default:
        return "Something went wrong";
    }
  } else {
    return "Something went wrong";
  }
};

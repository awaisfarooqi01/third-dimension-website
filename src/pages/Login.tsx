import React, { useContext, useState } from "react";
import { firebaseSignin } from "../firebaseServices/firebaseSignin";
import { handleLoginError } from "../utils/handleLoginError";
import { User } from "firebase/auth";
import { setItemInLocalStore } from "../utils/localStore";
import { UserContext } from "../context/UserContextProvider";
import { Link, useNavigate } from "react-router-dom";

interface FormData {
  email: string;
  password: string;
}

interface Errors {
  email?: string;
  password?: string;
}

const Login: React.FC = () => {
  const initialFormData: FormData = {
    email: "",
    password: "",
  };

  const { userState, dispatchUser } = useContext(UserContext);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Errors>({});
  const [submitBtnDisability, setSubmitBtnDisability] = useState(false);
  const [toastVisibility, setToastVisibility] = useState<"hidden" | "flex">(
    "hidden"
  );
  const navigate = useNavigate();
  const [toastMessage, setToastMessage] = useState("");
  if (userState.user && userState.user.email) {
    navigate("/manage-team");
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors: Errors = {};

    if (!formData.email) {
      validationErrors.email = "Email is required";
    }
    if (!formData.password) {
      validationErrors.password = "Password is required";
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitBtnDisability(true);
    try {
      const userData = await firebaseSignin(formData.email, formData.password);
      const user: User = userData.user;
      setItemInLocalStore("user", user);
      dispatchUser({ type: "LOGIN", payload: user });
      console.log(user);
      setFormData(initialFormData);
      setErrors({});
      navigate("/manage-team");
    } catch (error) {
      console.error("Error logging in:", error);
      const errorMessage = handleLoginError(error);
      setToastMessage(errorMessage);
      setToastVisibility("flex");
      setTimeout(() => {
        setToastVisibility("hidden");
      }, 3000);
    }
    setSubmitBtnDisability(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
    setErrors({ ...errors, [id]: "" });
  };

  return (
    <div className="h-full min-h-screen w-screen flex flex-col justify-center items-center bg-transparent">
      <Link to="/" className="self-end mr-8">
        <button className="btn btn-primary">Back to Home</button>
      </Link>
      <div className="grid gap-8">
        <div
          id="back-div"
          className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-[26px] m-4"
        >
          <div className="border-[20px] border-transparent rounded-[20px] dark:bg-gray-900 bg-white shadow-lg xl:p-10 2xl:p-10 lg:p-10 md:p-10 sm:p-2 m-2">
            <h1 className="pt-8 pb-6 font-bold dark:text-gray-400 text-5xl text-center cursor-default">
              Log in
            </h1>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 dark:text-gray-400 text-lg"
                >
                  Email
                </label>
                <input
                  id="email"
                  className="border p-3 dark:bg-indigo-700 dark:text-gray-300 dark:border-gray-700 shadow-md placeholder:text-base focus:scale-105 ease-in-out duration-300 border-gray-300 rounded-lg w-full"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 dark:text-gray-400 text-lg"
                >
                  Password
                </label>
                <input
                  id="password"
                  className="border p-3 shadow-md dark:bg-indigo-700 dark:text-gray-300 dark:border-gray-700 placeholder:text-base focus:scale-105 ease-in-out duration-300 border-gray-300 rounded-lg w-full"
                  type="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleInputChange}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                )}
              </div>
              <button
                disabled={submitBtnDisability}
                className="btn btn-primary w-full"
                type="submit"
              >
                {submitBtnDisability ? "Logging in..." : "Log In"}
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className={`toast ${toastVisibility}`}>
        <div className="alert alert-error">
          <span>{toastMessage}</span>
        </div>
      </div>
    </div>
  );
};

export default Login;

import React, { useState, ChangeEvent, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface Errors {
  name: string;
  email: string;
  message: string;
}

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<Errors>({
    name: "",
    email: "",
    message: "",
  });

  const [submitBtnDisability, setSubmitBtnDisability] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "",
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Errors = {
      name: "",
      email: "",
      message: "",
    };
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitBtnDisability(true);

    if (validateForm()) {
      emailjs
        .send(
          SERVICE_ID,
          TEMPLATE_ID,
          formData as unknown as Record<string, unknown>,
          PUBLIC_KEY
        )
        .then((response) => {
          console.log("SUCCESS!", response.status, response.text);
          setFormData({
            name: "",
            email: "",
            message: "",
          });
          toast.success("Your message has been delivered");
          setSubmitBtnDisability(false);
        })
        .catch((err) => {
          console.error("FAILED...", err);
          toast.error("Something went wrong, Please try again later");
          setSubmitBtnDisability(false);
        });
    } else {
      setSubmitBtnDisability(false);
    }
  };

  return (
    <span className="bg-[#290606] rounded-lg p-6">
      <ToastContainer />
      <h3 className="text-2xl font-bold mb-4 text-gray-400">Drop a Line</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="name" className="block text-xl mb-2 text-gray-400">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-slate-800 rounded-lg p-2 outline-none"
          />
          {errors.name && <p className="text-red-500 mt-2">{errors.name}</p>}
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-xl mb-2 text-gray-400">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-slate-800 rounded-lg p-2 outline-none"
          />
          {errors.email && <p className="text-red-500 mt-2">{errors.email}</p>}
        </div>
        <div className="mb-4">
          <label htmlFor="message" className="block text-xl mb-2 text-gray-400">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="w-full bg-slate-800 rounded-lg p-2 outline-none"
            rows={3}
          ></textarea>
          {errors.message && (
            <p className="text-red-500 mt-2">{errors.message}</p>
          )}
        </div>
        <button
          type="submit"
          disabled={submitBtnDisability}
          className="w-full btn btn-primary"
        >
          {submitBtnDisability ? "Sending..." : "Send"}
        </button>
      </form>
    </span>
  );
};

export default ContactForm;

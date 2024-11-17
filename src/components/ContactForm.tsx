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

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
        .send(SERVICE_ID, TEMPLATE_ID, formData as unknown as Record<string, unknown>, PUBLIC_KEY)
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
    <div className="p-0">
      <ToastContainer theme="dark" />
      <form onSubmit={handleSubmit}>
        <div className="mb-6">
          <label htmlFor="name" className="block text-xl text-gray-300 mb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-slate-900 rounded-lg p-3 text-gray-300 focus:outline-none"
          />
          {errors.name && <p className="text-red-500 mt-2">{errors.name}</p>}
        </div>
        <div className="mb-6">
          <label htmlFor="email" className="block text-xl text-gray-300 mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full bg-slate-900 rounded-lg p-3 text-gray-300 focus:outline-none"
          />
          {errors.email && <p className="text-red-500 mt-2">{errors.email}</p>}
        </div>
        <div className="mb-6">
          <label htmlFor="message" className="block text-xl text-gray-300 mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className="w-full bg-slate-900 rounded-lg p-3 text-gray-300 focus:outline-none"
            rows={4}
          ></textarea>
          {errors.message && <p className="text-red-500 mt-2">{errors.message}</p>}
        </div>
        <button
          type="submit"
          disabled={submitBtnDisability}
          className="w-full bg-gray-800 text-white py-3 rounded-lg hover:bg-gray-700 transition"
        >
          {submitBtnDisability ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;

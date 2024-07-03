const ContactForm = () => {
  return (
    <span className="bg-[rgb(18,26,45)] shadow-lg rounded-lg p-6">
      <h3 className="text-2xl font-bold mb-4">Contact Form</h3>
      <form>
        <div className="mb-4">
          <label htmlFor="name" className="block text-xl mb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            className="w-full bg-slate-800 rounded-lg p-2 outline-none"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="email" className="block text-xl mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="w-full bg-slate-800 rounded-lg p-2 outline-none"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="message" className="block text-xl mb-2">
            Message
          </label>
          <textarea
            id="message"
            className="w-full bg-slate-800 rounded-lg p-2 outline-none"
            rows={3}
          ></textarea>
        </div>
        <button type="submit" className="w-full btn btn-primary">
          Send
        </button>
      </form>
    </span>
  );
};

export default ContactForm;

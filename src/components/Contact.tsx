import Links from './Links';
import ContactForm from './ContactForm';

const Contact = () => {
  return (
    <section id="contact" className="text-white py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-8 text-gray-100">Contact Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className=" p-6 md:p-8 card-ui">
            <h3 className="text-2xl font-semibold text-gray-300 mb-6">Get in Touch</h3>
            <Links />
          </div>
          <div className=" p-6 md:p-8 card-ui">
            <h3 className="text-2xl font-semibold text-gray-300 mb-6">Drop a Line</h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

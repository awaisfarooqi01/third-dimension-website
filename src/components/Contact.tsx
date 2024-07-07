import Links from './Links'
import ContactForm from './ContactForm'

const Contact = () => {
  return (
    <section className="mb-16" id="contact">
        <h2 className="text-4xl font-bold text-center mb-8 text-gray-500">Contact Us</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Links />
          <ContactForm />
        </div>
      </section>
  )
}

export default Contact
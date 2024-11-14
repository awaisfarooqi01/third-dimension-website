import { Link } from "react-router-dom";
import SocialLinks from "./SocialLinks";

const Footer = () => {
  return (
    <footer className="text-white py-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About Us Section */}
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold text-teal-500">About Us</h3>
          <p className="text-gray-400 text-lg">
            We are an animation studio specializing in 3D hard surface and organic modeling, animation for gaming, cartoons, and movies, advanced rigging, texturing, and VFX. Our team of experts is dedicated to bringing your creative visions to life.
          </p>
        </div>

        {/* Quick Links Section */}
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold text-teal-500">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="text-gray-400 hover:text-white text-lg transition duration-300">
                Home
              </Link>
            </li>
            <li>
              <Link to="services" className="text-gray-400 hover:text-white text-lg transition duration-300">
                Services
              </Link>
            </li>
            <li>
              <Link to="projects" className="text-gray-400 hover:text-white text-lg transition duration-300">
                Our Projects
              </Link>
            </li>
            <li>
              <Link to="team" className="text-gray-400 hover:text-white text-lg transition duration-300">
                Our Team
              </Link>
            </li>
            <li>
              <Link to="contact" className="text-gray-400 hover:text-white text-lg transition duration-300">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Us Section */}
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold text-teal-500">Contact Us</h3>
          <p className="text-gray-400 text-lg">
            Islamabad, Pakistan <br />
            +92 317 9735574 <br />
            slefish11@gmail.com
          </p>
          <SocialLinks />
        </div>
      </div>

      {/* Footer Bottom Section */}
      <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} The 3rd Dimension. All rights reserved.</p>
        <p>
          Developed by{" "}
          <a
            href="mailto:awaisfarooqi.tech@gmail.com"
            className="text-blue-500 hover:underline"
          >
            Awais Farooqi
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;

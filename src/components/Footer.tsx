import { Link } from "react-router-dom";
import SocialLinks from "./SocialLinks";

const Footer = () => {
  return (
    <footer className=" text-white pt-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4 text-red-600">About Us</h3>
          <p className="text-gray-400">
            We are an animation studio specializing in 3D hard surface and
            organic modeling, animation for gaming, cartoons, and movies,
            advanced rigging, texturing, and VFX. Our team of experts is
            dedicated to bringing your creative visions to life.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4 text-red-600">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/">
                <span className="text-gray-400 hover:text-white">Home</span>
              </Link>
            </li>
            <li>
              <Link to="services">
                <span className="text-gray-400 hover:text-white">Services</span>
              </Link>
            </li>
            <li>
              <Link to="projects">
                <span className="text-gray-400 hover:text-white">
                  Our Projects
                </span>
              </Link>
            </li>
            <li>
              <Link to="team">
                <span className="text-gray-400 hover:text-white">Our Team</span>
              </Link>
            </li>
            <li>
              <Link to="contact">
                <span className="text-gray-400 hover:text-white">
                  Contact Us
                </span>
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold mb-4 text-red-600">Contact Us</h3>
          <p className="text-gray-400">
            1Islamabad, Pakistan <br />
            +92 317 9735574<br />
            slefish11@gmail.com
          </p>
          <SocialLinks />
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-500">
        &copy; {new Date().getFullYear()} The 3rd Dimension. All rights
        reserved.
        <br />
        Developed by{" "}
        <a
          href="mailto:awaisfarooqi.tech@gmail.com"
          className="text-blue-500 hover:underline"
        >
          Awais Farooqi
        </a>
      </div>
    </footer>
  );
};

export default Footer;

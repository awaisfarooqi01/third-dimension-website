import { FiFacebook, FiInstagram, FiLinkedin } from "react-icons/fi";
import { FaYoutube, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import { BsTwitterX } from "react-icons/bs";

const SocialLinks = () => {
  return (
    <div className="flex space-x-4 mt-4">
      <Link
        to="https://www.linkedin.com/in/muhammad-shayan-95188b300/"
        target="_blank"
        className="text-2xl"
        style={{ color: "#0077b5" }}
      >
        <FiLinkedin className="hover:scale-110 transition-transform duration-200" />
      </Link>
      <Link
        to="https://youtube.com/@beautifulhorrorshow1"
        target="_blank"
        className="text-2xl"
        style={{ color: "#FF0000" }}
      >
        <FaYoutube className="hover:scale-110 transition-transform duration-200" />
      </Link>
      <Link
        to="https://x.com/shayan_animator"
        target="_blank"
        className="text-2xl"
        style={{ color: "#aaa" }}
      >
        <BsTwitterX className="hover:scale-110 transition-transform duration-200" />
      </Link>
      <Link
        to="https://www.instagram.com/muhammad_shayan112"
        target="_blank"
        className="text-2xl"
        style={{ color: "#E1306C" }}
      >
        <FiInstagram className="hover:scale-110 transition-transform duration-200" />
      </Link>

      <Link
        to="https://www.facebook.com/profile.php?id=61556926191138"
        target="_blank"
        className="text-2xl"
        style={{ color: "#3b5998" }}
      >
        <FiFacebook className="hover:scale-110 transition-transform duration-200" />
      </Link>
      <Link
        to="https://wa.me/923179735574"
        target="_blank"
        className="text-2xl"
        style={{ color: "#25D366" }}
      >
        <FaWhatsapp className="hover:scale-110 transition-transform duration-200" />
      </Link>
    </div>
  );
};

export default SocialLinks;

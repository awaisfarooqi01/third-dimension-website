import {
  FiFacebook,
  FiInstagram,
  FiMail,
  FiMapPin,
  FiPhoneCall,
  FiTwitter,
} from "react-icons/fi";

const Links = () => {
  return (
    <div>
      <h3 className="text-2xl font-bold mb-4">Get in Touch</h3>
      <div className="mb-4 flex items-center">
        <FiPhoneCall className="text-2xl mr-4" />
        <p className="text-xl">+123 456 7890</p>
      </div>
      <div className="mb-4 flex items-center">
        <FiMail className="text-2xl mr-4" />
        <p className="text-xl">info@animationstudio.com</p>
      </div>
      <div className="mb-4 flex items-center">
        <FiMapPin className="text-2xl mr-4" />
        <p className="text-xl">123 Animation St, Creativity City</p>
      </div>
      <div className="flex space-x-4">
        <a href="#" className="text-2xl">
          <FiFacebook />
        </a>
        <a href="#" className="text-2xl">
          <FiTwitter />
        </a>
        <a href="#" className="text-2xl">
          <FiInstagram />
        </a>
      </div>
    </div>
  );
};

export default Links;

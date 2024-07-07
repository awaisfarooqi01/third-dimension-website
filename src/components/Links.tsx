import {
  FiMail,
  FiMapPin,
  FiPhoneCall,
} from "react-icons/fi";
import SocialLinks from "./SocialLinks";

const Links = () => {
  return (
    <div>
      <h3 className="text-2xl font-bold mb-4 text-red-600">Get in Touch</h3>
      <div className="mb-4 flex items-center text-gray-500">
        <FiPhoneCall className="text-2xl mr-4" />
        <p className="text-xl">+92 317 9735574</p>
      </div>
      <div className="mb-4 flex items-center text-gray-500">
        <FiMail className="text-2xl mr-4" />
        <p className="text-xl">slefish11@gmail.com</p>
      </div>
      <div className="mb-4 flex items-center text-gray-500">
        <FiMapPin className="text-2xl mr-4" />
        <p className="text-xl">Islamabad, Pakistan</p>
      </div>
      <SocialLinks />
    </div>
  );
};

export default Links;

import { FiMail, FiMapPin, FiPhoneCall } from "react-icons/fi";
import SocialLinks from "./SocialLinks";

const Links = () => {
  return (
    <div>
      <div className="mb-6 flex items-center text-gray-400">
        <FiPhoneCall className="text-2xl mr-4" />
        <p className="text-lg">+92 317 9735574</p>
      </div>
      <div className="mb-6 flex items-center text-gray-400">
        <FiMail className="text-2xl mr-4" />
        <p className="text-lg">slefish11@gmail.com</p>
      </div>
      <div className="mb-6 flex items-center text-gray-400">
        <FiMapPin className="text-2xl mr-4" />
        <p className="text-lg">Islamabad, Pakistan</p>
      </div>
      <div className="mt-4">
        <SocialLinks />
      </div>
    </div>
  );
};

export default Links;

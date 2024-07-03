import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import { AiOutlineStar } from "react-icons/ai";

const Star = ({ point }: { point: number }) => {
  const ratingStar = Array.from({ length: 5 }, (_, index) => {
    const starValue = index + 1;
    if (point >= starValue) {
      return <FaStar key={index} className="icon text-orange-500" />;
    } else if (point >= starValue - 0.5) {
      return <FaStarHalfAlt key={index} className="icon text-orange-500" />;
    } else {
      return <AiOutlineStar key={index} className="icon text-gray-400" />;
    }
  });

  return (
    <div className="flex gap-2 items-center">
      {ratingStar}
    </div>
  );
};

export default Star;

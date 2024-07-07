import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Star from "./StarRating";
import CardsSkeleton from "./CardsSkeleton";
import { ClientReview } from "../types/reviewTypes";
import { getClientReviews } from "../services/getClientReviews";

export default function Clients() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [clientReviews, setClientReviews] = useState<ClientReview[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getAllClientReviews = async () => {
      const reviews = await getClientReviews();
      setLoading(false);
      setClientReviews(reviews);
    };
    getAllClientReviews();
  }, []);

  const handlePrev = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? clientReviews.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === clientReviews.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <section className="container mx-auto" id="clients">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-500">Our Clients</h1>
      {loading ? (
        <CardsSkeleton />
      ) : (
        <div className="mt-8">
          <div className="carousel w-full flex flex-col">
          {clientReviews.map((review, index) => (
            <div
              key={index}
              className={`carousel-item flex justify-center items-center relative w-full ${
                index === activeIndex ? "block" : "hidden"
              }`}
            >
              <div className="border-[2px] border-red-700 flex flex-col items-center justify-center h-full lg:w-3/4 py-8 px-16 md:px-8 rounded-lg">
                <div className="relative h-24 w-24 mb-4 rounded-full overflow-hidden">
                  <img
                    src={review.image}
                    alt={"image"}
                    className="rounded-full object-cover"
                  />
                </div>
                <div className="mb-2">
                  <Star point={review.points} />
                </div>
                <p className="text-lg font-semibold text-center text-red-600">
                  {review.description}
                </p>
                <p className="text-gray-400 mt-4 text-center">
                  - {review.name}
                </p>
              </div>
              <div className="absolute flex justify-between transform -translate-y-1/2 left-5 right-5 top-1/2">
                <button onClick={handlePrev} className="btn btn-circle text-red-600">
                  ❮
                </button>
                <button onClick={handleNext} className="btn btn-circle text-red-500">
                  ❯
                </button>
              </div>
            </div>
          ))}
          <div className="flex justify-center mt-8">
            <Link to="/clients" className="btn btn-primary">
              View All Reviews
            </Link>
          </div>
        </div>
        </div>
      )}
    </section>
  );
}

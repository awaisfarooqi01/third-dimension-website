import { useEffect, useState } from "react";
import CardsSkeleton from "./CardsSkeleton";
import Star from "./StarRating";
import { ClientReview } from "../types/reviewTypes";
import { getClientReviews } from "../services/getClientReviews";

const AllReviews = () => {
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

  return (
    <section className="container mx-auto" id="clients">
      <h1 className="text-4xl font-bold text-center mb-8">Our Clients</h1>
      {loading ? (
        <CardsSkeleton />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clientReviews.map((review) => (
            <div
              key={review.id}
              className={`flex w-full justify-center items-center`}
            >
              <div className="flex flex-col items-center justify-center h-full bg-[rgb(18,26,45)] py-8 px-16 md:px-8 rounded-lg shadow-xl">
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
                <p className="text-lg font-semibold text-white text-center">
                  {review.description}
                </p>
                <p className="text-gray-400 mt-4 text-center">
                  - {review.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default AllReviews;

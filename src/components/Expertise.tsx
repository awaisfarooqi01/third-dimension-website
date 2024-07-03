import { useEffect, useState } from "react";
import { Expertise } from "../types/expertiseTypes";
import { fetchExpertiseData } from "../data/ExpertiesData";
import CardsSkeleton from "./CardsSkeleton";

const Expertise = () => {
  const [expertiseData, setExpertiseData] = useState<Expertise[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchExpertiseData();
      setExpertiseData(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  return (
    <section className="mb-16">
      <h2 className="text-4xl font-bold text-center mb-8">Our Expertise</h2>
      {loading ? (
        <CardsSkeleton />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {expertiseData.map((item) => (
            <div
              key={item.id}
              className="bg-[rgb(18,26,45)] flex flex-col gap-3 shadow-lg rounded-lg text-center cursor-default hover:shadow-2xl"
            >
              <div className="flex justify-center items-center h-60">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full rounded-t-lg object-cover h-full"
                />
              </div>
              <h3 className="text-2xl font-bold">{item.title}</h3>
              <p className="text-gray-600 px-4 pb-4">{item.description}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Expertise;

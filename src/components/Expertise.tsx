import { useEffect, useState } from "react";
import { Expertise } from "../types/expertiseTypes";
import { fetchExpertiseData } from "../data/ExpertiesData";
import CardsSkeleton from "./CardsSkeleton";

const Expertises = () => {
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
      <h2 className="text-4xl font-bold text-center mb-8 text-gray-500">
        Our Expertise
      </h2>
      {loading ? (
        <CardsSkeleton />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {expertiseData.map((item) => (
            <div
              key={item.id}
              className=" shadow-custom-inset hover:shadow-custom-outset border-[1px] border-red-950 flex flex-col gap-3 rounded-lg text-center cursor-default"
            >
              <div className="flex justify-center items-center h-60">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full rounded-t-lg object-cover h-full"
                />
              </div>
              <h3 className="text-2xl font-bold text-red-600">{item.title}</h3>
              <p className=" px-4 pb-4 text-gray-500">{item.description}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Expertises;

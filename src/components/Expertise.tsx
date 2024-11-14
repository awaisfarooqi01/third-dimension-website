import { useEffect, useState } from "react";
import { Expertise } from "../types/expertiseTypes";
import { fetchExpertiseData } from "../data/ExpertiesData";
import CardsSkeleton from "./CardsSkeleton";

const Expertises: React.FC = () => {
  const [expertiseData, setExpertiseData] = useState<Expertise[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [imageLoading, setImageLoading] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchExpertiseData();
      setExpertiseData(data);
      setLoading(false);
    };

    fetchData();
  }, []);

  const handleImageLoad = (id: number) => {
    setImageLoading((prev) => ({ ...prev, [id]: false }));
  };

  return (
    <section className="mb-16 text-white py-12 px-4 md:px-8">
      <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-200 animate-fadeIn">
        Our Expertise
      </h2>
      {loading ? (
        <CardsSkeleton />
      ) : (
        <div className="flex flex-wrap justify-center gap-10">
          {expertiseData.map((item) => (
            <div
              key={item.id}
              className="relative flex flex-col items-center justify-between w-full sm:w-80 md:w-96 lg:w-1/3 xl:w-1/4 p-6 overflow-hidden hover:scale-105 transition-transform duration-500 ease-in-out card-ui"
            >
              {/* Image */}
              <div className="relative w-full h-48 bg-gray-700 rounded-lg overflow-hidden mb-6">
                {imageLoading[item.id] !== false && (
                  <div className="absolute inset-0 bg-gray-600 animate-pulse"></div>
                )}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                  onLoad={() => handleImageLoad(item.id)}
                  onError={() =>
                    setImageLoading((prev) => ({ ...prev, [item.id]: true }))
                  }
                  style={
                    imageLoading[item.id] === false ? {} : { display: "none" }
                  }
                />
              </div>

              {/* Content */}
              <div className="text-center space-y-4">
                <h3 className="text-3xl font-semibold text-blue-400 hover:text-white transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-lg text-gray-300">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Expertises;

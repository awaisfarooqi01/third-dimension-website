import { Link, useLocation } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { useEffect, useState } from "react";
import { getProjects } from "../services/getProjects";
import { Project } from "../types/projectTypes";
import CardsSkeleton from "./CardsSkeleton";
import { isVideo } from "../utils/isVideo";

const Portfolio = () => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getAllProjects = async () => {
      const allProjects = await getProjects();
      setLoading(false);
      setProjects(allProjects);
    };
    getAllProjects();
  }, []);

  return (
    <section className="mb-16 py-12 px-4 md:px-8 ">
      <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-200 animate-fadeIn">
        Our Projects
      </h2>

      {loading ? (
        <CardsSkeleton />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.slice(0, isHomePage ? 3 : projects.length).map((project, index) => (
            <div
              key={index}
              className={`relative overflow-hidden card-ui transition-all duration-300 transform hover:scale-105 hover:shadow-2xl ${
                index === 0 ? "col-span-1 lg:col-span-2" : "col-span-1"
              }`}
            >
              <div className="relative w-full h-60">
                {isVideo(project.media) ? (
                  <video
                    src={project.media}
                    muted
                    disablePictureInPicture
                    controlsList="nodownload"
                    autoPlay
                    loop
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <img
                    src={project.media}
                    alt="project media"
                    className="object-cover w-full h-full"
                  />
                )}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black opacity-50"></div>
              <div className="relative p-6 z-10 text-white">
                <h3 className="text-2xl font-semibold mb-4">{project.name}</h3>
                <Link to={`/projects/${project.id}`}>
                  <button className="btn btn-secondary w-full rounded-md bg-teal-500 hover:bg-teal-600 text-gray-950 border-none transition-colors duration-300">
                    View Details
                  </button>
                </Link>
              </div>
            </div>
          ))}

          {/* "View All Projects" button for Home Page */}
          {isHomePage && (
            <div className="relative h-full w-full flex items-center justify-center overflow-hidden rounded-lg shadow-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl col-span-1 card-ui">
              <Link
                to="/projects"
                className=" h-full w-full flex flex-col items-center justify-center p-6 transition-all duration-300"
              >
                <FaArrowRight className="h-12 w-12 mb-4 text-teal-500" />
                <span className="text-xl font-semibold text-white text-center">
                  View All Projects
                </span>
              </Link>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default Portfolio;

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
    <section className="mb-16" id="portfolio">
      <h2 className="text-4xl font-bold text-center mb-8 text-gray-500">
        Our Projects
      </h2>
      {loading ? (
        <CardsSkeleton />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {projects
            .slice(0, isHomePage ? 3 : projects.length)
            .map((project, index) => (
              <div
                key={index}
                className=" shadow-custom-inset hover:shadow-custom-outset border-[1px] border-red-950 flex flex-col gap-4 justify-between cursor-default rounded-lg overflow-hidden"
              >
                <div className=" flex justify-center w-full items-center max-h-60">
                  {isVideo(project.media) ? (
                    <video
                      src={project.media}
                      muted
                      disablePictureInPicture
                      controlsList="nodownload"
                      autoPlay
                      loop
                      className="max-h-60 object-cover w-full m-auto"
                    />
                  ) : (
                    <img
                      src={project.media}
                      alt="project media"
                      className="max-h-60 object-cover w-full"
                    />
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-4 text-gray-500">
                    {project.name}
                  </h3>
                  <Link to={`/projects/${project.id}`}>
                    <button className="btn btn-secondary w-full bg-red-800 text-gray-300 border-none">
                      View Full Project
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          {isHomePage && (
            <div className=" shadow-custom-inset hover:shadow-custom-outset border-[1px] border-red-950 flex justify-center cursor-pointer rounded-lg overflow-hidden">
              <Link
                to="/projects"
                className="flex flex-col items-center justify-center cursor-pointer rounded-lg overflow-hidden p-6"
              >
                <FaArrowRight className="h-12 w-12 mb-4 text-red-700" />
                <span className="text-xl font-bold text-center">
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

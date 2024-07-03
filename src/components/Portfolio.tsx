import { Link, useLocation } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { useEffect, useState } from "react";
import { getProjects } from "../services/getProjects";
import { Project } from "../types/projectTypes";
import CardsSkeleton from "./CardsSkeleton";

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
      <h2 className="text-4xl font-bold text-center mb-8">Our Projects</h2>
      {loading ? (
        <CardsSkeleton />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {projects
            .slice(0, isHomePage ? 3 : projects.length)
            .map((project, index) => (
              <div
                key={index}
                className="bg-[rgb(18,26,45)] flex flex-col gap-4 justify-between shadow-lg cursor-pointer rounded-lg overflow-hidden hover:shadow-2xl"
              >
                <div className=" flex justify-center items-center h-60">
                  <img
                    src={project.media}
                    alt={project.name}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-4">{project.name}</h3>
                  <Link to={`/projects/${project.id}`}>
                    <button className="btn btn-secondary w-full">
                      View Full Project
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          {isHomePage && (
            <div className="flex justify-center bg-[rgb(18,26,45)] shadow-lg cursor-pointer rounded-lg overflow-hidden hover:shadow-2xl">
              <Link
                to="/portfolio"
                className="flex flex-col items-center justify-center cursor-pointer rounded-lg overflow-hidden p-6"
              >
                <FaArrowRight className="h-12 w-12 text-primary mb-4" />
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

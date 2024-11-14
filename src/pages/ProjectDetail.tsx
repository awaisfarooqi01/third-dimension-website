import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Project } from "../types/projectTypes";
import { firebaseGetDoc } from "../firebaseServices/firebaseGetDoc";
import NotFoundPage from "./NotFoundPage";
import { isVideo } from "../utils/isVideo";

const ProjectDetails = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [notFound, setNotFound] = useState<boolean>(false);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const projectDetails = await firebaseGetDoc(
          "projects",
          projectId ? projectId : ""
        );
        if (projectDetails.exists()) {
          setProject(projectDetails.data() as Project);
          setNotFound(false);
        } else {
          setNotFound(true);
        }
      } catch (error) {
        console.log("Error in fetching project: ", error);
        setNotFound(true);
      }
    };
    fetchProject();
  }, [projectId]);

  if (notFound) {
    return <NotFoundPage />;
  }

  const extractYouTubeId = (url: string) => {
    const shortMatch = url.match(/\/shorts\/([a-zA-Z0-9_-]+)/);
    const videoMatch = url.match(/v=([a-zA-Z0-9_-]+)/);
    if (shortMatch) {
      return shortMatch[1];
    } else if (videoMatch) {
      return videoMatch[1];
    } else {
      return "";
    }
  };

  return (
    <div className="w-full h-full py-12 px-6">
      {project ? (
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
          {/* Left Section: Project Details */}
          <div className="flex flex-col gap-6 md:w-2/3 lg:w-2/5">
            <div className="text-3xl font-extrabold text-white mb-4">{project.name}</div>

            {/* Project Media (either image or video) */}
            <div className="w-full bg-gray-800 rounded-lg overflow-hidden shadow-lg">
              {isVideo(project.media) ? (
                <video
                  src={project.media}
                  controls
                  disablePictureInPicture
                  controlsList="nodownload"
                  autoPlay
                  loop
                  className="w-full h-[400px] object-cover"
                />
              ) : (
                <img
                  src={project.media}
                  alt="project media"
                  className="w-full h-[400px] object-cover"
                />
              )}
            </div>

            {/* Project Information */}
            <div className="text-white text-lg mt-6">
              <div className="mb-4">
                <strong>Completed in: </strong>
                {project.duration}
              </div>

              <div className="mb-4">
                <strong>Technology Used: </strong>
                <div className="text-gray-400">{project.technologyUsed}</div>
              </div>

              <div>
                <strong>About Project:</strong>
                <p className="text-gray-400 mt-2">{project.description}</p>
              </div>
            </div>
          </div>

          {/* Right Section: YouTube Embed (if available) */}
          {project.youtubeLink ? (
            <div className="w-full md:w-3/5 lg:w-3/5 mt-8 md:mt-0">
              <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  src={`https://www.youtube.com/embed/${extractYouTubeId(project.youtubeLink)}`}
                  title={project.name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full rounded-lg"
                ></iframe>
              </div>
            </div>
          ) : null} {/* Don't show YouTube section if no link is provided */}
        </div>
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          <span className="loading loading-spinner loading-lg bg-blue-600"></span>
        </div>
      )}
    </div>
  );
};

export default ProjectDetails;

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
    <div className="w-full h-full">
      {project ? (
        <div className="w-full h-full flex flex-col justify-center md:flex-row gap-8">
          <div
            className={`border-[1px] border-gray-700 rounded-xl h-fit w-full flex flex-col items-center ${
              project.youtubeLink ? "md:w-2/5" : "md:w-8/12 lg:w-1/2"
            }`}
          >
            <div className="flex justify-center border-b-[1px] border-gray-700 w-full p-4 font-medium text-xl text-nowrap">
              {project.name}
            </div>
            <div className="border-b-[1px] border-gray-700 w-full max-h-80">
              {isVideo(project.media) ? (
                <video
                  src={project.media}
                  controls
                  disablePictureInPicture
                  controlsList="nodownload"
                  autoPlay
                  loop
                  className="max-h-80 object-cover w-auto m-auto"
                />
              ) : (
                <img
                  src={project.media}
                  alt="project media"
                  className="max-h-80 object-cover w-full"
                />
              )}
            </div>
            <div className="border-b-[1px] border-gray-700 p-4 w-full text-nowrap">
              Completed in {project.duration}
            </div>
            <div className="border-b-[1px] border-gray-700 p-4 w-full h-auto flex flex-col gap-4">
              <div className="text-lg font-medium">Technology Used</div>
              <div>{project.technologyUsed}</div>
            </div>
            <div className="w-full h-auto flex flex-col p-4 gap-4">
              <div className="text-lg font-medium">About Project</div>
              <div>{project.description}</div>
            </div>
          </div>
          {project.youtubeLink && (
            <div className="w-full flex flex-col items-center gap-6 md:w-3/5">
              <div className="w-full h-[24rem]">
                <iframe
                  src={`https://www.youtube.com/embed/${extractYouTubeId(project.youtubeLink)}`}
                  title={project.name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full rounded-xl"
                ></iframe>
              </div>
            </div>
          )}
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

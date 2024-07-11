import React, { useState, useRef, ChangeEvent, useEffect } from "react";
import { FiEdit2 } from "react-icons/fi";
import { RiDeleteBin5Line } from "react-icons/ri";
import { generateUniqueId } from "../utils/generateUniqueKey";
import { firebaseSetDoc } from "../firebaseServices/firebaseSetDoc";
import { ToastContainer, toast } from "react-toastify";
import { extractFilename } from "../utils/extractFilename";
// import { firebaseGetCollection } from "../firebaseServices/firebaseGetCollection";
import TableSkeleton from "../components/TableSkeleton";
import { firebaseDelDoc } from "../firebaseServices/firebaseDelDoc";
import ConfirmationDialog from "../components/ConfirmDialog";
import { firebaseUploadImage } from "../firebaseServices/firebaseUploadImage";
import { firebasedelImage } from "../firebaseServices/firebaseDelImage";
import { Project } from "../types/projectTypes";
import { getProjects } from "../services/getProjects";
import { isVideo } from "../utils/isVideo";

interface Errors {
  name?: string;
  description?: string;
  technologyUsed?: string;
  duration?: string;
  media?: string;
  order?: string;
}

const ProjectManagement: React.FC = () => {
  const initialState: Project = {
    id: null,
    name: "",
    description: "",
    technologyUsed: "",
    duration: "",
    order: 0,
    media: "",
    mediaFile: null,
    youtubeLink: "",
  };

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);
  const [deleteBtnDisability, setDeleteBtnDisability] = useState(false);

  useEffect(() => {
    const getAllProjects = async () => {
      const allProjects = await getProjects();
      setLoading(false);
      setProjects(allProjects);
    };
    getAllProjects();
  }, []);

  const [currentProject, setCurrentProject] = useState<Project>(initialState);
  const [isSubmitBtnDisable, setSubmitBtnDisability] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setCurrentProject({ ...currentProject, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleMediaChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCurrentProject({
        ...currentProject,
        media: URL.createObjectURL(e.target.files[0]),
        mediaFile: e.target.files[0],
      });
      setErrors({ ...errors, media: "" });
    }
  };

  const handleSave = async () => {
    const validationErrors: Errors = {};

    if (!currentProject.name) {
      validationErrors.name = "Name is required";
    }
    if (!currentProject.description) {
      validationErrors.description = "Description is required";
    }
    if (!currentProject.technologyUsed) {
      validationErrors.technologyUsed = "Technology Used is required";
    }
    if (!currentProject.duration) {
      validationErrors.duration = "Duration is required";
    }
    if (!currentProject.media) {
      validationErrors.media = "Image is required";
    }
    if (!currentProject.order) {
      validationErrors.order = "Order is required";
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitBtnDisability(true);
    try {
      if (currentProject.id === null) {
        const mediaUrl = await firebaseUploadImage(
          "projects",
          currentProject.mediaFile!
        );
        const id = generateUniqueId();
        const newProject: Project = {
          id: id,
          media: mediaUrl,
          order: currentProject.order,
          description: currentProject.description,
          technologyUsed: currentProject.technologyUsed,
          duration: currentProject.duration,
          name: currentProject.name,
          youtubeLink: currentProject.youtubeLink
            ? currentProject.youtubeLink
            : "",
        };
        await firebaseSetDoc("projects", id, newProject);
        setProjects(
          [...projects, newProject].sort((a, b) => a.order - b.order)
        );
        closeModal();
        toast.success("Project Added successfully");
      } else {
        const currentProjectOldData = projects.filter((value) => {
          return value.id === currentProject.id;
        });
        if (
          currentProjectOldData[0].name === currentProject.name &&
          currentProjectOldData[0].description === currentProject.description &&
          currentProjectOldData[0].technologyUsed ===
            currentProject.technologyUsed &&
          currentProjectOldData[0].duration === currentProject.duration &&
          currentProjectOldData[0].media === currentProject.media &&
          currentProjectOldData[0].order === currentProject.order &&
          currentProjectOldData[0].youtubeLink === currentProject.youtubeLink
        ) {
          setSubmitBtnDisability(false);
          toast.success("No changes found");
          closeModal();
          return;
        }
        if (currentProject.mediaFile) {
          const oldUrl = currentProjectOldData[0].media;
          const mediaName = extractFilename(oldUrl);
          await firebasedelImage(`projects/${mediaName}`);
          const newUrl = await firebaseUploadImage(
            "projects",
            currentProject.mediaFile!
          );
          const newProject = {
            media: newUrl,
            order: currentProject.order,
            description: currentProject.description,
            technologyUsed: currentProject.technologyUsed,
            duration: currentProject.duration,
            name: currentProject.name,
            id: currentProject.id,
            youtubeLink: currentProject.youtubeLink,
          };
          await firebaseSetDoc("projects", currentProject.id, newProject);
          setProjects(
            projects
              .map((value) => {
                if (value.id === currentProject.id) {
                  return newProject;
                }
                return value;
              })
              .sort((a, b) => a.order - b.order)
          );
          toast.success("Project Updated Successfully");
        } else {
          const newProject = {
            media: currentProject.media,
            order: currentProject.order,
            description: currentProject.description,
            technologyUsed: currentProject.technologyUsed,
            duration: currentProject.duration,
            name: currentProject.name,
            id: currentProject.id,
            youtubeLink: currentProject.youtubeLink,
          };
          await firebaseSetDoc("projects", currentProject.id, newProject);
          setProjects(
            projects
              .map((value) => {
                if (value.id === currentProject.id) {
                  return newProject;
                }
                return value;
              })
              .sort((a, b) => a.order - b.order)
          );
          toast.success("Project Updated Successfully");
        }
        closeModal();
      }
    } catch (error) {
      console.log("Error in adding new project", error);
      closeModal();
      toast.error("Could not submit, try later");
    }
    setSubmitBtnDisability(false);
  };

  const handleEdit = (project: Project) => {
    setCurrentProject(project);
    openModal();
  };

  const openModal = () => {
    (document.getElementById("project-modal") as HTMLDialogElement).showModal();
  };

  const closeModal = () => {
    if (isSubmitBtnDisable) return;
    (document.getElementById("project-modal") as HTMLDialogElement).close();
    setCurrentProject(initialState);
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // Reset file input
    }
  };

  const openAddModal = () => {
    setCurrentProject({
      id: null,
      name: "",
      description: "",
      technologyUsed: "",
      duration: "",
      media: "",
      order: projects.length + 1,
    });
    setErrors({});
    openModal();
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // Reset file input
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const deleteProjectData = projects.filter((value) => {
        return value.id === id;
      });
      const mediaToDelete = extractFilename(deleteProjectData[0].media);
      await firebasedelImage(`projects/${mediaToDelete}`);
      await firebaseDelDoc("projects", id);
      toast.success("Project Deleted Successfully");
      setProjects(projects.filter((project) => project.id !== id));
    } catch (error) {
      console.log("Error in deleting project", error);
      toast.error("Cannot Delete, try later");
    }
  };

  const confirmDelete = (id: string) => {
    setProjectToDelete(id);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setProjectToDelete(null);
  };

  const handleConfirmDelete = () => {
    if (projectToDelete) {
      setDeleteBtnDisability(true);
      handleDelete(projectToDelete);
      setDeleteBtnDisability(false);
    }
    closeDialog();
  };

  return (
    <div className="w-full flex flex-col">
      <ToastContainer />
      <div className="flex justify-between items-center">
        <h2 className="text-sm md:text-xl text-nowrap font-normal">
          Manage Projects
        </h2>
        <button className=" btn btn-primary mb-4" onClick={openAddModal}>
          Add Project
        </button>
      </div>
      {loading ? (
        <TableSkeleton />
      ) : (
        <div className="overflow-x-auto w-full">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Order</th>
                <th>Picture</th>
                <th>Name</th>
                <th>Description</th>
                <th>Technology Used</th>
                <th>Duration</th>
                <th>YouTube Link</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id}>
                  <td className="min-w-16">{project.order}</td>
                  <td>
                    <div className="mask w-16 h-16 flex items-center justify-center">
                      {isVideo(project.media) ? (
                        <video
                          src={project.media}
                          muted
                          disablePictureInPicture
                          controlsList="nodownload"
                          autoPlay
                          loop
                          className="max-h-16 object-cover w-full m-auto"
                        />
                      ) : (
                        <img
                          src={project.media}
                          alt="project media"
                          className="max-h-16 object-cover w-full"
                        />
                      )}
                    </div>
                  </td>
                  <td className="min-w-32">{project.name}</td>
                  <td className="min-w-48">{project.description}</td>
                  <td className="min-w-32">{project.technologyUsed}</td>
                  <td className="min-w-24">{project.duration}</td>
                  <td className="min-w-24">
                    {project.youtubeLink ? project.youtubeLink : "Null"}
                  </td>
                  <td className="flex flex-row gap-2">
                    <button
                      className="btn btn-outline btn-primary btn-sm"
                      onClick={() => handleEdit(project)}
                    >
                      <FiEdit2 className="text-gray-400" />
                    </button>
                    <button
                      className="btn btn-outline btn-secondary btn-sm"
                      onClick={() => confirmDelete(project.id!)}
                    >
                      <RiDeleteBin5Line className="text-gray-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <dialog id="project-modal" className="modal">
        <div className="modal-box w-full max-w-lg bg-[#111]">
          <h3 className="font-bold text-lg">
            {currentProject.id === null ? "Add Project" : "Edit Project"}
          </h3>
          <div className="py-4 flex gap-2 flex-col">
            <div>
              <span className="label-text label">Pick a Picture</span>
              <input
                type="file"
                className="file-input file-input-bordered w-full"
                onChange={handleMediaChange}
                accept="image/*, video/*"
                ref={fileInputRef}
              />
              {errors.media && (
                <p className="text-red-500 text-sm mt-1">{errors.media}</p>
              )}
              {currentProject.media && (
                <div className="mt-2">
                  <img
                    src={currentProject.media}
                    alt="Project"
                    className="max-h-40"
                  />
                </div>
              )}
            </div>
            <div>
              <span className="label-text label">Name</span>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={currentProject.name}
                className="input input-bordered w-full"
                onChange={handleInputChange}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>
            <div>
              <span className="label-text label">Description</span>
              <textarea
                name="description"
                placeholder="Description"
                value={currentProject.description}
                className="textarea textarea-bordered w-full"
                onChange={handleInputChange}
              ></textarea>
              {errors.description && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.description}
                </p>
              )}
            </div>
            <div>
              <span className="label-text label">Technology Used</span>
              <input
                type="text"
                name="technologyUsed"
                placeholder="Technology Used"
                value={currentProject.technologyUsed}
                className="input input-bordered w-full"
                onChange={handleInputChange}
              />
              {errors.technologyUsed && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.technologyUsed}
                </p>
              )}
            </div>
            <div>
              <span className="label-text label">Duration</span>
              <input
                type="text"
                name="duration"
                placeholder="Duration"
                value={currentProject.duration}
                className="input input-bordered w-full"
                onChange={handleInputChange}
              />
              {errors.duration && (
                <p className="text-red-500 text-sm mt-1">{errors.duration}</p>
              )}
            </div>
            <div>
              <span className="label-text label">
                Order ( Based on order number project will appear on Home page &
                shouldn't be same )
              </span>
              <input
                type="number"
                name="order"
                placeholder="Order"
                value={currentProject.order}
                className="input input-bordered w-full"
                onChange={handleInputChange}
              />
              {errors.order && (
                <p className="text-red-500 text-sm mt-1">{errors.order}</p>
              )}
            </div>
            <div>
              <span className="label-text label">
                YouTube Video Link (optional)
              </span>
              <input
                type="text"
                name="youtubeLink"
                placeholder="YouTube Video Link"
                value={currentProject.youtubeLink}
                className="input input-bordered w-full"
                onChange={handleInputChange}
              />
            </div>
          </div>
          <div className="modal-action">
            <button
              className="btn"
              disabled={isSubmitBtnDisable}
              onClick={closeModal}
            >
              Cancel
            </button>
            {isSubmitBtnDisable ? (
              <button className=" btn bg-blue-500 loading loading-spinner loading-md"></button>
            ) : (
              <button
                className="btn btn-primary"
                disabled={isSubmitBtnDisable}
                onClick={handleSave}
              >
                Save
              </button>
            )}
          </div>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>

      <ConfirmationDialog
        isOpen={isDialogOpen}
        onClose={closeDialog}
        onConfirm={handleConfirmDelete}
        deleteBtnDisability={deleteBtnDisability}
        message={`Are you sure you want to delete this project?`}
      />
    </div>
  );
};

export default ProjectManagement;

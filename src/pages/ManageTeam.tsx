import React, { useState, useRef, ChangeEvent, useEffect } from "react";
import { FiEdit2 } from "react-icons/fi";
import { RiDeleteBin5Line } from "react-icons/ri";
import { generateUniqueId } from "../utils/generateUniqueKey";
import { firebaseUploadImage } from "../firebaseServices/firebaseUploadImage";
import { firebaseSetDoc } from "../firebaseServices/firebaseSetDoc";
import { ToastContainer, toast } from "react-toastify";
import { firebasedelImage } from "../firebaseServices/firebaseDelImage";
import { extractFilename } from "../utils/extractFilename";
import TableSkeleton from "../components/TableSkeleton";
import { firebaseDelDoc } from "../firebaseServices/firebaseDelDoc";
import ConfirmationDialog from "../components/ConfirmDialog";
import { TeamMember } from "../types/teamTypes";
import { getTeamMembers } from "../services/getTeamMembers";

interface Errors {
  name?: string;
  role?: string;
  description?: string;
  image?: string;
  order?: string;
}

const TeamManagement: React.FC = () => {
  const initialState: TeamMember = {
    id: null,
    name: "",
    role: "",
    description: "",
    image: "",
    order: 0,
    imageFile: null,
  };
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false); // State for dialog
  const [memberToDelete, setMemberToDelete] = useState<string | null>(null); // State to hold member ID for deletion
  const [deleteBtnDisability, setDeleteBtnDisability] = useState(false);

  useEffect(() => {
    const getAllTeamMembers = async () => {
      const members = await getTeamMembers();
      setLoading(false);
      setTeamMembers(members);
    };
    getAllTeamMembers();
  }, []);

  const [currentMember, setCurrentMember] = useState<TeamMember>(initialState);
  const [isSubmitBtnDisable, setSubmitBtnDisability] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setCurrentMember({ ...currentMember, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCurrentMember({
        ...currentMember,
        image: URL.createObjectURL(e.target.files[0]),
        imageFile: e.target.files[0],
      });
      setErrors({ ...errors, image: "" });
    }
  };

  const handleSave = async () => {
    const validationErrors: Errors = {};

    if (!currentMember.name) {
      validationErrors.name = "Name is required";
    }
    if (!currentMember.role) {
      validationErrors.role = "Role is required";
    }
    if (!currentMember.description) {
      validationErrors.description = "Description is required";
    }
    if (!currentMember.image) {
      validationErrors.image = "Image is required";
    }
    if (!currentMember.order) {
      validationErrors.order = "Order is required";
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitBtnDisability(true);
    try {
      if (currentMember.id === null) {
        const imageUrl = await firebaseUploadImage(
          "team",
          currentMember.imageFile!
        );
        const id = generateUniqueId();
        const newMember: TeamMember = {
          id: id,
          image: imageUrl,
          order: currentMember.order,
          description: currentMember.description,
          role: currentMember.role,
          name: currentMember.name,
        };
        await firebaseSetDoc("team", id, newMember);
        setTeamMembers(
          [...teamMembers, newMember].sort((a, b) => a.order - b.order)
        );
        closeModal();
        toast.success("Member Added successfully");
      } else {
        const currentMemberOldData = teamMembers.filter((value) => {
          return value.id == currentMember.id;
        });
        if (
          currentMemberOldData[0].name === currentMember.name &&
          currentMemberOldData[0].role === currentMember.role &&
          currentMemberOldData[0].description === currentMember.description &&
          currentMemberOldData[0].image === currentMember.image &&
          currentMemberOldData[0].order === currentMember.order
        ) {
          setSubmitBtnDisability(false);
          toast.success("No changes found");
          closeModal();
          return;
        }
        if (currentMember.imageFile) {
          const oldUrl = currentMemberOldData[0].image;
          const imageName = extractFilename(oldUrl);
          await firebasedelImage(`team/${imageName}`);
          const newUrl = await firebaseUploadImage(
            "team",
            currentMember.imageFile!
          );
          const newMember = {
            image: newUrl,
            order: currentMember.order,
            description: currentMember.description,
            role: currentMember.role,
            name: currentMember.name,
            id: currentMember.id,
          };
          await firebaseSetDoc("team", currentMember.id, newMember);
          setTeamMembers(
            teamMembers
              .map((value) => {
                if (value.id == currentMember.id) {
                  return newMember;
                }
                return value;
              })
              .sort((a, b) => a.order - b.order)
          );
          toast.success("Member Updated Successfully");
        } else {
          const newMember = {
            image: currentMember.image,
            order: currentMember.order,
            description: currentMember.description,
            role: currentMember.role,
            name: currentMember.name,
            id: currentMember.id,
          };
          await firebaseSetDoc("team", currentMember.id, newMember);
          setTeamMembers(
            teamMembers
              .map((value) => {
                if (value.id == currentMember.id) {
                  return newMember;
                }
                return value;
              })
              .sort((a, b) => a.order - b.order)
          );
          toast.success("Member Updated Successfully");
        }
        closeModal();
      }
    } catch (error) {
      console.log("Error in adding new member", error);
      closeModal();
      toast.error("Could not submit, try later");
    }
    setSubmitBtnDisability(false);
  };

  const handleEdit = (member: TeamMember) => {
    setCurrentMember(member);
    openModal();
  };

  const openModal = () => {
    (document.getElementById("member-modal") as HTMLDialogElement).showModal();
  };

  const closeModal = () => {
    if (isSubmitBtnDisable) return;
    (document.getElementById("member-modal") as HTMLDialogElement).close();
    setCurrentMember(initialState);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const openAddModal = () => {
    setCurrentMember({
      id: null,
      name: "",
      role: "",
      description: "",
      image: "",
      order: teamMembers.length + 1,
    });
    setErrors({});
    openModal();
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const deleteMemberData = teamMembers.filter((value) => {
        return value.id == id;
      });
      const imageToDelete = extractFilename(deleteMemberData[0].image);
      await firebasedelImage(`team/${imageToDelete}`);
      await firebaseDelDoc("team", id);
      toast.success("Member Deleted Successfully");
      setTeamMembers(teamMembers.filter((member) => member.id !== id));
    } catch (error) {
      console.log("Error in deleting member", error);
      toast.error("Cannot Delete, try later");
    }
  };

  const confirmDelete = (id: string) => {
    setMemberToDelete(id);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setMemberToDelete(null);
  };

  const handleConfirmDelete = () => {
    if (memberToDelete) {
      setDeleteBtnDisability(true);
      handleDelete(memberToDelete);
      setDeleteBtnDisability(false);
    }
    closeDialog();
  };

  return (
    <div className="w-full flex flex-col">
      <ToastContainer />
      <div className="flex justify-between items-center">
        <h2 className=" text-sm md:text-xl text-nowrap font-normal">
          Manage Your Team Members
        </h2>
        <button
          className="self-end btn btn-primary mb-4"
          onClick={openAddModal}
        >
          Add New Member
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
                <th>Image</th>
                <th>Name</th>
                <th>Role</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {teamMembers.map((member) => (
                <tr key={member.id}>
                  <td className="min-w-16">{member.order}</td>
                  <td>
                    <div className="mask mask-squircle w-12 h-12 flex items-center justify-center">
                      <img src={member.image} alt={member.name} />
                    </div>
                  </td>
                  <td className="min-w-32">{member.name}</td>
                  <td className="min-w-32">{member.role}</td>
                  <td className="min-w-52 max-w-96">{member.description}</td>
                  <td className="flex flex-row gap-2">
                    <button
                      className="btn btn-outline btn-primary btn-sm"
                      onClick={() => handleEdit(member)}
                    >
                      <FiEdit2 />
                    </button>
                    <button
                      className="btn btn-outline btn-secondary btn-sm"
                      onClick={() => confirmDelete(member.id!)}
                    >
                      <RiDeleteBin5Line />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <dialog id="member-modal" className="modal">
        <div className="modal-box w-full max-w-lg">
          <h3 className="font-bold text-lg">
            {currentMember.id === null ? "Add Member" : "Edit Member"}
          </h3>
          <div className="py-4 flex gap-2 flex-col">
            <div>
              <span className="label-text label">Pick a Picture</span>
              <input
                type="file"
                className="file-input file-input-bordered w-full"
                onChange={handleImageChange}
                accept="image/*"
                ref={fileInputRef}
              />
              {errors.image && (
                <p className="text-red-500 text-sm mt-1">{errors.image}</p>
              )}
              {currentMember.image && (
                <div className="mt-2">
                  <img
                    src={currentMember.image}
                    alt="Client"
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
                value={currentMember.name}
                className="input input-bordered w-full"
                onChange={handleInputChange}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>
            <div>
              <span className="label-text label">Role</span>
              <input
                type="text"
                name="role"
                placeholder="Role"
                value={currentMember.role}
                className="input input-bordered w-full"
                onChange={handleInputChange}
              />
              {errors.role && (
                <p className="text-red-500 text-sm mt-1">{errors.role}</p>
              )}
            </div>
            <div>
              <span className="label-text label">Bio</span>
              <textarea
                name="description"
                placeholder="Description"
                value={currentMember.description}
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
              <span className="label-text label">
                Order ( Based on order number member will be appear on Home page
                & shouldn't be same )
              </span>
              <input
                type="number"
                name="order"
                placeholder="Order"
                value={currentMember.order}
                className="input input-bordered w-full"
                onChange={handleInputChange}
              />
              <p className="text-red-500 text-sm mt-1">{errors.order}</p>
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
        message={`Are you sure you want to delete this member?`}
      />
    </div>
  );
};

export default TeamManagement;

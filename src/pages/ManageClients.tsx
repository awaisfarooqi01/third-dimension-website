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
import { ClientReview } from "../types/reviewTypes";
import { getClientReviews } from "../services/getClientReviews";

interface Errors {
  name?: string;
  image?: string;
  description?: string;
  points?: string;
}

const ClientReviewManagement: React.FC = () => {
  const initialState: ClientReview = {
    id: null,
    name: "",
    image: "",
    description: "",
    points: 0,
    imageFile: null,
  };

  const [clientReviews, setClientReviews] = useState<ClientReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [reviewToDelete, setReviewToDelete] = useState<string | null>(null);
  const [deleteBtnDisability, setDeleteBtnDisability] = useState(false);

  useEffect(() => {
    const getAllClientReviews = async () => {
      const reviews = await getClientReviews();
      setLoading(false);
      setClientReviews(reviews);
    };
    getAllClientReviews();
  }, []);

  const [currentReview, setCurrentReview] =
    useState<ClientReview>(initialState);
  const [isSubmitBtnDisable, setSubmitBtnDisability] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setCurrentReview({ ...currentReview, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handlePointsChange = (e: ChangeEvent<HTMLInputElement>) => {
    const points = parseFloat(e.target.value);
    if (points >= 0 && points <= 5) {
      setCurrentReview({ ...currentReview, points });
      setErrors({ ...errors, points: "" });
    } else {
      setErrors({ ...errors, points: "Points must be between 0 and 5" });
    }
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCurrentReview({
        ...currentReview,
        image: URL.createObjectURL(e.target.files[0]),
        imageFile: e.target.files[0],
      });
      setErrors({ ...errors, image: "" });
    }
  };

  const handleSave = async () => {
    const validationErrors: Errors = {};

    if (!currentReview.name) {
      validationErrors.name = "Name is required";
    }
    if (!currentReview.description) {
      validationErrors.description = "Description is required";
    }
    if (!currentReview.image) {
      validationErrors.image = "Image is required";
    }
    if (currentReview.points < 0 || currentReview.points > 5) {
      validationErrors.points = "Points must be between 0 and 5";
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitBtnDisability(true);
    try {
      if (currentReview.id === null) {
        const imageUrl = await firebaseUploadImage(
          "reviews",
          currentReview.imageFile!
        );
        const id = generateUniqueId();
        const newReview: ClientReview = {
          id: id,
          image: imageUrl,
          description: currentReview.description,
          points: currentReview.points,
          name: currentReview.name,
        };
        await firebaseSetDoc("reviews", id, newReview);
        setClientReviews([...clientReviews, newReview]);
        closeModal();
        toast.success("Review added successfully");
      } else {
        const currentReviewOldData = clientReviews.filter((value) => {
          return value.id == currentReview.id;
        });
        if (
          currentReviewOldData[0].name === currentReview.name &&
          currentReviewOldData[0].description === currentReview.description &&
          currentReviewOldData[0].image === currentReview.image &&
          currentReviewOldData[0].points === currentReview.points
        ) {
          setSubmitBtnDisability(false);
          toast.success("No changes found");
          closeModal();
          return;
        }
        if (currentReview.imageFile) {
          const oldUrl = currentReviewOldData[0].image;
          const imageName = extractFilename(oldUrl);
          await firebasedelImage(`reviews/${imageName}`);
          const newUrl = await firebaseUploadImage(
            "reviews",
            currentReview.imageFile!
          );
          const newReview = {
            image: newUrl,
            description: currentReview.description,
            points: currentReview.points,
            name: currentReview.name,
            id: currentReview.id,
          };
          await firebaseSetDoc("reviews", currentReview.id, newReview);
          setClientReviews(
            clientReviews.map((value) => {
              if (value.id == currentReview.id) {
                return newReview;
              }
              return value;
            })
          );
          toast.success("Review updated successfully");
        } else {
          const newReview = {
            image: currentReview.image,
            description: currentReview.description,
            points: currentReview.points,
            name: currentReview.name,
            id: currentReview.id,
          };
          await firebaseSetDoc("reviews", currentReview.id, newReview);
          setClientReviews(
            clientReviews.map((value) => {
              if (value.id == currentReview.id) {
                return newReview;
              }
              return value;
            })
          );
          toast.success("Review updated successfully");
        }
        closeModal();
      }
    } catch (error) {
      console.log("Error in adding new review", error);
      closeModal();
      toast.error("Could not submit, try later");
    }
    setSubmitBtnDisability(false);
  };

  const handleEdit = (review: ClientReview) => {
    setCurrentReview(review);
    openModal();
  };

  const openModal = () => {
    (document.getElementById("review-modal") as HTMLDialogElement).showModal();
  };

  const closeModal = () => {
    if (isSubmitBtnDisable) return;
    (document.getElementById("review-modal") as HTMLDialogElement).close();
    setCurrentReview(initialState);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const openAddModal = () => {
    setCurrentReview({
      id: null,
      name: "",
      image: "",
      description: "",
      points: 0,
    });
    setErrors({});
    openModal();
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const deleteReviewData = clientReviews.filter((value) => {
        return value.id == id;
      });
      const imageToDelete = extractFilename(deleteReviewData[0].image);
      await firebasedelImage(`reviews/${imageToDelete}`);
      await firebaseDelDoc("reviews", id);
      toast.success("Review deleted successfully");
      setClientReviews(clientReviews.filter((review) => review.id !== id));
    } catch (error) {
      console.log("Error in deleting review", error);
      toast.error("Cannot delete, try later");
    }
  };

  const confirmDelete = (id: string) => {
    setReviewToDelete(id);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setReviewToDelete(null);
  };

  const handleConfirmDelete = () => {
    if (reviewToDelete) {
      setDeleteBtnDisability(true);
      handleDelete(reviewToDelete);
      setDeleteBtnDisability(false);
    }
    closeDialog();
  };

  return (
    <div className="w-full flex flex-col">
      <ToastContainer />
      <div className="flex justify-between items-center">
        <h2 className="text-sm md:text-xl text-nowrap font-normal">
          Manage Client Reviews
        </h2>
        <button
          className="self-end btn btn-primary mb-4"
          onClick={openAddModal}
        >
          Add Review
        </button>
      </div>
      {loading ? (
        <TableSkeleton />
      ) : (
        <div className="overflow-x-auto w-full">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Description</th>
                <th>Points</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {clientReviews.map((review) => (
                <tr key={review.id}>
                  <td>
                    <div className="mask mask-squircle w-12 h-12 flex items-center justify-center">
                      <img src={review.image} alt="Client Image" />
                    </div>
                  </td>
                  <td className="min-w-32">{review.name}</td>
                  <td className="min-w-52 max-w-96">{review.description}</td>
                  <td className="min-w-16">{review.points}</td>
                  <td className="flex gap-2">
                    <button
                      className="btn btn-outline btn-primary btn-sm"
                      onClick={() => handleEdit(review)}
                    >
                      <FiEdit2 className="text-gray-400" />
                    </button>
                    <button
                      className="btn btn-outline btn-secondary btn-sm"
                      onClick={() => confirmDelete(review.id!)}
                      disabled={deleteBtnDisability}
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
      <dialog id="review-modal" className="modal">
        <form method="dialog" className="modal-box max-w-xl bg-[#111]">
          <h3 className="font-bold text-lg">
            {currentReview.id ? "Edit Review" : "Add New Review"}
          </h3>

          <div className="py-4">
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text">Client Name</span>
              </label>
              <input
                type="text"
                name="name"
                value={currentReview.name}
                onChange={handleInputChange}
                className="input input-bordered"
              />
              {errors.name && (
                <span className="text-red-500">{errors.name}</span>
              )}
            </div>
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text">Client Image</span>
              </label>
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleImageChange}
                ref={fileInputRef}
                className="file-input file-input-bordered"
              />
              {errors.image && (
                <span className="text-red-500">{errors.image}</span>
              )}
              {currentReview.image && (
                <div className="mt-2">
                  <img
                    src={currentReview.image}
                    alt="Client"
                    className="max-h-40"
                  />
                </div>
              )}
            </div>
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text">Review</span>
              </label>
              <textarea
                name="description"
                value={currentReview.description}
                onChange={handleInputChange}
                className="textarea textarea-bordered"
              />
              {errors.description && (
                <span className="text-red-500">{errors.description}</span>
              )}
            </div>
            <div className="form-control mb-4">
              <label className="label">
                <span className="label-text">Rating Points (0-5)</span>
              </label>
              <input
                type="number"
                name="points"
                value={currentReview.points}
                onChange={handlePointsChange}
                className="input input-bordered"
                min="0"
                max="5"
                step="0.1"
              />
              {errors.points && (
                <span className="text-red-500">{errors.points}</span>
              )}
            </div>
            <div className="modal-action">
              <button
                type="button"
                className="btn btn-outline"
                onClick={closeModal}
                disabled={isSubmitBtnDisable}
              >
                Cancel
              </button>
              {isSubmitBtnDisable ? (
                <button className=" btn bg-blue-500 loading loading-spinner loading-md"></button>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleSave}
                  disabled={isSubmitBtnDisable}
                >
                  Save
                </button>
              )}
            </div>
          </div>
        </form>
      </dialog>
      <ConfirmationDialog
        isOpen={isDialogOpen}
        onClose={closeDialog}
        onConfirm={handleConfirmDelete}
        message="Are you sure you want to delete this review?"
        deleteBtnDisability={deleteBtnDisability}
      />
    </div>
  );
};

export default ClientReviewManagement;

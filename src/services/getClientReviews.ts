import { firebaseGetCollection } from "../firebaseServices/firebaseGetCollection";
import { ClientReview } from "../types/reviewTypes";

export const getClientReviews = async () => {
  const querySnapshot = await firebaseGetCollection("reviews");
  const reviews: ClientReview[] = [];
  querySnapshot.forEach((doc) => {
    reviews.push(doc.data() as ClientReview);
  });
  return reviews;
};

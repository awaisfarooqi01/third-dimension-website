import { firebaseGetCollection } from "../firebaseServices/firebaseGetCollection";
import { TeamMember } from "../types/teamTypes";

export const getTeamMembers = async () => {
  const querySnapshot = await firebaseGetCollection("team");
  const members: TeamMember[] = [];
  querySnapshot.forEach((doc) => {
    members.push(doc.data() as TeamMember);
  });
  members.sort((a, b) => a.order - b.order);
  return members;
};

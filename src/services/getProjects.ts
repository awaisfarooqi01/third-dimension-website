import { firebaseGetCollection } from "../firebaseServices/firebaseGetCollection";
import { Project } from "../types/projectTypes";

export const getProjects = async () => {
    const querySnapshot = await firebaseGetCollection("projects");
    const projectsList: Project[] = [];
    querySnapshot.forEach((doc) => {
      projectsList.push(doc.data() as Project);
    });
    projectsList.sort((a, b) => a.order - b.order);
    return projectsList;
  };
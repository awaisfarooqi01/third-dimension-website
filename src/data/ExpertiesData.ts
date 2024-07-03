import blenderImage from "../assets/images/blender.jpeg";
import premiereProImage from "../assets/images/premierePro.png";
import photoshopImage from "../assets/images/photoshop.jpeg";
import mayaImage from "../assets/images/maya.webp";
import substancePainterImage from "../assets/images/substancePainter.png";
import plasticityImage from "../assets/images/plasticity.jpg";
import afterEffectsImage from "../assets/images/afterEffects.jpeg";
import zbrushImage from "../assets/images/zbrush.jpg";
import { Expertise } from "../types/expertiseTypes";

const expertiseData: Expertise[] = [
  {
    id: 1,
    image: blenderImage,
    title: "Blender",
    description:
      "Blender is our go-to tool for creating stunning 3D models and animations. Its robust features and flexibility make it perfect for any project.",
  },
  {
    id: 2,
    image: zbrushImage,
    title: "ZBrush",
    description:
      "ZBrush enables us to sculpt detailed and intricate designs, bringing characters and environments to life with unparalleled precision.",
  },
  {
    id: 3,
    image: mayaImage,
    title: "Maya",
    description:
      "Maya is our powerhouse for animation and rigging. Its advanced tools help us create realistic movements and complex scenes effortlessly.",
  },
  {
    id: 4,
    image: substancePainterImage,
    title: "Substance Painter",
    description:
      "Substance Painter allows us to add rich textures and materials to our models, enhancing their realism and visual appeal.",
  },
  {
    id: 5,
    image: plasticityImage,
    title: "Plasticity",
    description:
      "Plasticity offers us the flexibility to experiment and innovate, pushing the boundaries of what's possible in animation and modeling.",
  },
  {
    id: 6,
    image: photoshopImage,
    title: "Photoshop",
    description:
      "Photoshop is essential for our digital painting and compositing needs, helping us create stunning visuals and final touches.",
  },
  {
    id: 7,
    image: afterEffectsImage,
    title: "After Effects",
    description:
      "After Effects allows us to add dynamic motion graphics and visual effects, bringing an extra layer of excitement to our projects.",
  },
  {
    id: 8,
    image: premiereProImage,
    title: "Premiere Pro",
    description:
      "Premiere Pro is our choice for video editing, enabling us to craft compelling narratives and seamless sequences with ease.",
  },
];

const fetchExpertiseData = (): Promise<Expertise[]> => {
  return new Promise((resolve, _reject) => {
    resolve(expertiseData);
  });
};

export { fetchExpertiseData };

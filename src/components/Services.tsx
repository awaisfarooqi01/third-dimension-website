import { FaCogs, FaFilm, FaRobot, FaPaintBrush, FaMagic } from "react-icons/fa";

const Services = () => {
  const services = [
    {
      title: "3D Hard Surface & Organic Modeling",
      description:
        "We specialize in creating both hard surface and organic models with exceptional detail and accuracy.",
      icon: <FaCogs size={50} className="text-blue-400" />, // Gear icon for modeling
    },
    {
      title: "3D Animation for Gaming, Cartoons & Movies",
      description:
        "Our animations bring characters and scenes to life, tailored for gaming, cartoons, and cinematic experiences.",
      icon: <FaFilm size={50} className="text-yellow-400" />, // Film reel icon for animation
    },
    {
      title: "Advanced Level Rigging",
      description:
        "We offer advanced rigging services to ensure your models move naturally and realistically.",
      icon: <FaRobot size={50} className="text-green-400" />, // Robot icon for rigging
    },
    {
      title: "Texturing",
      description:
        "Our texturing services add depth and realism to your models, making them stand out.",
      icon: <FaPaintBrush size={50} className="text-red-400" />, // Paint brush icon for texturing
    },
    {
      title: "VFX",
      description:
        "Our VFX expertise enhances your projects with breathtaking visual effects and cinematic quality.",
      icon: <FaMagic size={50} className="text-purple-400" />, // Magic wand icon for VFX
    },
  ];

  return (
    <section className="mb-16 py-12 px-4 md:px-8 ">
      <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-200 animate-fadeIn">
        Our Services
      </h2>
      <div className="flex flex-wrap justify-center gap-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="relative flex flex-col items-center justify-between w-full sm:w-80 md:w-96 lg:w-1/3 xl:w-1/4 p-6 card-ui overflow-hidden transition-all duration-500 ease-in-out hover:scale-105"
          >
            {/* Icon */}
            <div className="mb-6 text-center">
              {service.icon}
            </div>

            {/* Content */}
            <div className="text-center space-y-4">
              <h3 className="text-3xl font-semibold text-blue-400 hover:text-white transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-lg text-gray-300">{service.description}</p>
            </div>

            {/* Background Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-800 to-transparent opacity-30"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;

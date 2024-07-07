const Services = () => {
  const services = [
    {
      title: "3D Hard Surface & Organic Modeling",
      description:
        "We specialize in creating both hard surface and organic models with exceptional detail and accuracy.",
    },
    {
      title: "3D Animation for Gaming, Cartoons & Movies",
      description:
        "Our animations bring characters and scenes to life, tailored for gaming, cartoons, and cinematic experiences.",
    },
    {
      title: "Advanced Level Rigging",
      description:
        "We offer advanced rigging services to ensure your models move naturally and realistically.",
    },
    {
      title: "Texturing",
      description:
        "Our texturing services add depth and realism to your models, making them stand out.",
    },
    {
      title: "VFX",
      description:
        "Our VFX expertise enhances your projects with breathtaking visual effects and cinematic quality.",
    },
  ];

  return (
    <section className="mb-16" id="services">
      <h2 className="text-4xl font-bold text-center mb-8 text-gray-500">Our Services</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="hover:shadow-custom-inset shadow-custom-outset cursor-default rounded-lg p-6 text-center"
          >
            <h3 className="text-2xl font-bold mb-2 text-red-600">
              {service.title}
            </h3>
            <p className="text-gray-500">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;

const Services = () => {
  return (
    <section className="mb-16" id="services">
      <h2 className="text-4xl font-bold text-center mb-8">Our Services</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        <div className="bg-[rgb(18,26,45)] cursor-default shadow-lg rounded-lg p-6 text-center">
          <h3 className="text-2xl font-bold mb-2">
            3D Hard Surface & Organic Modeling
          </h3>
          <p className="text-gray-600">
            We specialize in creating both hard surface and organic models with
            exceptional detail and accuracy.
          </p>
        </div>
        <div className="bg-[rgb(18,26,45)] cursor-default shadow-lg rounded-lg p-6 text-center">
          <h3 className="text-2xl font-bold mb-2">
            3D Animation for Gaming, Cartoons & Movies
          </h3>
          <p className="text-gray-600">
            Our animations bring characters and scenes to life, tailored for
            gaming, cartoons, and cinematic experiences.
          </p>
        </div>
        <div className="bg-[rgb(18,26,45)] cursor-default shadow-lg rounded-lg p-6 text-center">
          <h3 className="text-2xl font-bold mb-2">Advanced Level Rigging</h3>
          <p className="text-gray-600">
            We offer advanced rigging services to ensure your models move
            naturally and realistically.
          </p>
        </div>
        <div className="bg-[rgb(18,26,45)] cursor-default shadow-lg rounded-lg p-6 text-center">
          <h3 className="text-2xl font-bold mb-2">Texturing</h3>
          <p className="text-gray-600">
            Our texturing services add depth and realism to your models, making
            them stand out.
          </p>
        </div>
        <div className="bg-[rgb(18,26,45)] cursor-default shadow-lg rounded-lg p-6 text-center">
          <h3 className="text-2xl font-bold mb-2">VFX</h3>
          <p className="text-gray-600">
            Our VFX expertise enhances your projects with breathtaking visual
            effects and cinematic quality.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;

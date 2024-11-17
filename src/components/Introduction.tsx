// import animeVideo from "../assets/videos/main-animation.mp4";
const animeVideo =
  "https://firebasestorage.googleapis.com/v0/b/the-3rd-dimension.appspot.com/o/pageAnimationStatic%2Fmain-animation.mp4?alt=media&token=48731c87-6221-44cd-918c-669d1b28e874";

const Introduction = () => {
  return (
    <section
      className="mb-8 flex flex-col md:flex-row items-center text-center md:text-left bg-black text-white py-8 px-4 md:px-12"
      id="/"
    >
      {/* Text Section */}
      <div className="md:w-1/2 mb-8 md:mb-0 animate-fadeIn">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
          Welcome to{" "}
          <span className="text-blue-400 font-serif italic">
            The 3rd Dimension
          </span>
        </h1>
        <p className="text-lg md:text-2xl text-gray-300 leading-relaxed">
          We bring your stories to life with cutting-edge technology and
          creative artistry.
        </p>
      </div>

      {/* Video Section */}
      <div className="md:w-1/2 flex justify-center animate-zoomIn">
        <video
          src={animeVideo}
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
          controlsList="nodownload nofullscreen noremoteplayback"
          className="w-full max-w-lg h-auto rounded-lg object-cover"
          onContextMenu={(e) => e.preventDefault()}
        >
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
};

export default Introduction;

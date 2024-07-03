import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className=" flex items-center justify-center w-full h-full">
      <div className="shadow overflow-hidden sm:rounded-lg pb-8">
        <div className="text-center pt-8">
          <h1 className=" text-5xl md:text-9xl font-bold text-purple-400">
            404
          </h1>
          <h1 className="text-3xl md:text-6xl font-medium py-8">
            Oops! Page not found
          </h1>
          <p className="text-lg md:text-2xl pb-8 px-12 font-medium">
            Oops! The page you are looking for does not exist. It might have
            been moved or deleted.
          </p>
          <Link to={"/"}>
            <button className="btn btn-primary">HOME</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;

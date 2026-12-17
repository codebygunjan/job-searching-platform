import React from "react";

const HeadingBox = () => {
  return (
    <div className="job-panel lg:m-15 xl:mx-45 lg:py-10 lg:px-7 m-4 py-6 px-5 md:h-70 h-63 flex flex-col items-center">
      <div className="flex gap-5 items-center justify-center md:text-5xl text-2xl font-bold">
        <h1 className="">Find Your</h1>
        <h1 className="text-purple-600">Dream Job</h1>
      </div>
      <p className="text-gray-300 pt-4 md:text-lg text-md">
        Discover opportunities that matches your passion. Your next career move
        is just one click away.
      </p>
    </div>
  );
};

export default HeadingBox;

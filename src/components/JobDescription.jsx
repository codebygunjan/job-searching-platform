import { X } from "lucide-react";
import React from "react";

const JobDescription = ({ data, onClose }) => {
  return (
    <div className="fixed bg-black/50 backdrop-blur-sm inset-0 z-10">
      <div className="bg-black border border-gray-600 rounded-lg relative flex justify-center my-15 md:p-7 p-3 items-center w-full max-w-lg mx-auto">
        <div
          onClick={onClose}
          className="absolute top-1 right-2 p-2 hover:bg-gray-800 active:bg-black rounded-full hover:text-gray-100"
        >
          <X strokeWidth={4} color="#A9A9A9" />
        </div>
        <div className="mt-7">
          <h1 className="text-3xl">{data.title}</h1>
          <p className="text-gray-400">{data.company}</p>
          <div className="flex items-center gap-3 mt-3">
            <span className="bg-gray-800/80 p-1 rounded-md">
              {data.location}
            </span>
            <span className="bg-gray-800/80 p-1 rounded-md">
              {data.jobType}
            </span>
          </div>
          <div className="mt-6">
            <h1 className="text-2xl ">About the role </h1>
            <p className=" text-gray-400">{data.description}</p>
          </div>
          <div>
            <h3 className="text-xl mt-5">Key Requirements</h3>
            <ul className="pl-4 mt-2">
              {data.requirements.map((requirement) => (
                <li
                  key={requirement}
                  className="list-disc marker:text-purple-400 text-gray-400"
                >
                  {requirement}
                </li>
              ))}
            </ul>
          </div>

          <div className=" mt-5 flex items-center">
            <h3 className="text-xl">Salary Range:</h3>
            <p className="px-2 text-gray-400">{data.salary}</p>
          </div>
          <div className=" mt-3 flex items-center">
            <h3 className="text-xl">Category:</h3>
            <p className="px-2 text-gray-400">{data.category}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDescription;

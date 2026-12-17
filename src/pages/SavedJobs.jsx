import { Bookmark } from "lucide-react";
import React, { useState } from "react";

const SavedJobs = ({ savedJobs, setSavedJobs }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:mx-10 mx-5">
      {savedJobs.map((job) => (
        <div
          key={job.id}
          className="xl:w-155 lg:w-125 md:w-95 w-full rounded-xl border py-5.5 px-4 border-purple-800/40 border-l-7 shadow-sm shadow-purple-900/30 border-l-purple-700 p-3"
        >
          <div className="flex justify-between items-center">
            <h1 className=" lg:text-2xl text-xl text-gray-200 group-hover:text-purple-400">
              {job.title}
            </h1>
            <span
              onClick={() => {
                let remove = savedJobs.filter((card) => card.id !== job.id);
                setSavedJobs(remove);
              }}
              className="text-purple-700 bg-[#101424] cursor-pointer active:bg-[#101424] mx-1 rounded-full border border-gray-700 p-1.5"
            >
              <Bookmark size={19} fill="#8200DB" />
            </span>
          </div>

          <p className=" text-lg text-gray-500 py-1 flex items-center gap-2">
            <span className="text-gray-400 font-semibold"> Category : </span>
            {job.category}
          </p>
          <p className=" text-lg text-gray-500 py-1 flex items-center gap-2">
            <span className="text-gray-400 font-semibold"> Type : </span>
            {job.jobType}
          </p>
        </div>
      ))}

      {savedJobs.length === 0 && (
        <div className="flex justify-center items-center">
          <h1 className="text-2xl font-semibold">
            Looks like You haven't saved any Jobs yet.
          </h1>
        </div>
      )}
    </div>
  );
};

export default SavedJobs;

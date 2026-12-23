import { CircleCheckBig } from "lucide-react";
import React from "react";

const AppliedJobs = ({ appliedJobs }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:mx-10 mx-5">
      {appliedJobs.map((job) => (
        <div
          key={job.id}
          className="xl:w-155 lg:w-125 md:w-95 w-full rounded-xl border border-green-800/40 border-l-7 shadow-sm shadow-green-900/30 border-l-green-500 md:p-5 p-3 py-5"
        >
          <div className="flex justify-between items-center pt-2">
            <h1 className="md:text-2xl text-lg">{job.title}</h1>
            <p className="flex md:text-md text-xs items-center gap-1 text-green-400 rounded-xl md:px-3 px-2 py-1 bg-green-600/20 ">
              <CircleCheckBig size={14} color="#05DF72" strokeWidth={2} />
              submitted
            </p>
          </div>
          <div className="flex gap-7 items-center pt-1 md:text-md text-xs">
            <p className="text-gray-500">{job.company}</p>
            <p className="text-gray-400">• {job.jobType}</p>
          </div>
          <div className="pt-4 text-gray-300 text-md">
            Applied on: {job.appliedAt}
          </div>
          <p className="pt-3 text-gray-400  md:text-lg text-md">
            Compensation:{" "}
            <span className="md:text-[18px] text-[15px] text-gray-200 ">
              {job.salary}
            </span>
          </p>
        </div>
      ))}

      {appliedJobs.length === 0 && (
        <div className="flex justify-center items-center">
          <h1 className="text-2xl font-semibold">
            Looks like You haven't applied for any Jobs yet.
          </h1>
        </div>
      )}
    </div>
  );
};

export default AppliedJobs;

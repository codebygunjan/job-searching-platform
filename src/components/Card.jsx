import { jobs } from "../data/jobs";
import { ArrowUpRight, Bookmark, CircleCheckBig } from "lucide-react";
import JobDescription from "./JobDescription";
import { useState } from "react";
import ApplyModal from "./ApplyModal";
import { useClerk, useUser } from "@clerk/react";

const Card = ({
  search,
  location,
  selectedType,
  selectedCategory,
  maxSalary,
  savedJobs,
  setSavedJobs,
  appliedJobs,
  setAppliedJobs,
}) => {
  const [clickedCardData, setClickedCardData] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const filteredSearch = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.category.toLowerCase().includes(search.toLowerCase()),
  );
  const filteredLocation = filteredSearch.filter((job) =>
    job.location.toLowerCase().includes(location.toLowerCase()),
  );

  const filteredTypes =
    selectedType === ""
      ? filteredLocation
      : filteredLocation.filter(
          (job) => job.jobType.toLowerCase() === selectedType.toLowerCase(),
        );

  const filteredCategory =
    selectedCategory === ""
      ? filteredTypes
      : filteredTypes.filter((job) =>
          job.category.toLowerCase().includes(selectedCategory.toLowerCase()),
        );

  const filteredSalary = filteredCategory.filter((job) => {
    const matches = job.salary.match(/\d+/g);
    const minJobLPA = Number(matches[0]);

    return minJobLPA <= maxSalary;
  });

  const { user } = useUser();
  const { openSignIn } = useClerk();

  return (
    <div className="">
      <div className="grid grid-cols-1 md:grid-cols-[repeat(2,minmax(0,470px))] justify-center gap-7 mx-5">
        {filteredSalary.map((job) => {
          const isSaved = savedJobs.some((card) => card.id === job.id);
          const isApplied = appliedJobs.some((card) => card.id === job.id);
          return (
            <div
              className="group job-panel md:w-95 xl:w-120 px-5 py-2 hover:bg-white/5 hover:shadow-sm backdrop-blur-2xl "
              key={job.id}
              onClick={() => setClickedCardData(job)}
            >
              <div className="flex justify-between items-center">
                <h1 className="md:text-2xl xl:text-2xl lg:text-xl text-xl text-gray-200 group-hover:text-purple-400">
                  {job.title}
                </h1>
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    let alreadyAdded = savedJobs.some(
                      (card) => card.id === job.id,
                    );
                    if (alreadyAdded) {
                      let removeAndKeep = savedJobs.filter(
                        (item) => item.id !== job.id,
                      );
                      setSavedJobs(removeAndKeep);
                      return;
                    }

                    let updatedJobs = [...savedJobs, job];
                    setSavedJobs(updatedJobs);
                    localStorage.setItem(
                      "savedJobs",
                      JSON.stringify(updatedJobs),
                    );
                  }}
                  className="text-gray-400 bg-[#101424] cursor-pointer active:bg-[#101424] hover:bg-white/10 mx-1 rounded-full border border-gray-700 p-1.5"
                >
                  <Bookmark
                    size={19}
                    fill={isSaved ? "#8200DB" : "transparent"}
                    strokeWidth={1}
                  />
                </span>
              </div>
              <p className="text-gray-300/70 md:text-[15px] text-sm pb-3 group-hover:text-gray-200">
                {job.company} - {job.jobType}
              </p>
              <p className="text-gray-300/70 md:text-[16px] text-sm pb-3 group-hover:text-gray-200">
                {job.location}
              </p>

              <p className="job-panel bg-linear-to-l from-purple-700 to-blue-400 inline px-3 py-1 font-semibold ">
                {job.salary}
              </p>
              <div className="flex justify-between items-center text-gray-400 pt-3">
                <button
                  disabled={isApplied}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!user) {
                      return openSignIn();
                    }
                    setSelectedJob(job);
                  }}
                  className={`flex gap-1 items-center duration-300 hover:border-transparent justify-center job-panel px-3 my-2 text-gray-300 py-1 ${isApplied ? "bg-green-600 text-white border-transparent" : "bg-transparent hover:bg-purple-700"}`}
                >
                  {isApplied ? (
                    <>
                      Applied <CircleCheckBig size={16} />
                    </>
                  ) : (
                    <>
                      Apply Now <ArrowUpRight size={16} />
                    </>
                  )}
                </button>
                <p className="md:text-sm text-xs">{job.posted}</p>
              </div>
            </div>
          );
        })}

        {clickedCardData && (
          <JobDescription
            data={clickedCardData}
            onClose={() => setClickedCardData(null)}
          />
        )}

        {selectedJob && (
          <ApplyModal
            selectedJob={selectedJob}
            onClose={() => setSelectedJob(null)}
            appliedJobs={appliedJobs}
            setAppliedJobs={setAppliedJobs}
          />
        )}

        {filteredSalary.length === 0 && (
          <div className="grid grid-cols-1 w-full">
            {" "}
            <h1 className="text-3xl text-gray-500 capitalize">
              no matching results found
            </h1>
          </div>
        )}
      </div>
    </div>
  );
};

export default Card;

import { X } from "lucide-react";
import { useState } from "react";

const ApplyModal = ({ selectedJob, onClose, appliedJobs, setAppliedJobs }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [resumeName, setResumeName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newApplication = {
      ...selectedJob,
      resumeName,
      appliedAt: new Date().toLocaleDateString(),
    };
    setAppliedJobs([...appliedJobs, newApplication]);
    onClose();
  };

  return (
    <div className="fixed bg-black/90 inset-0 backdrop-blur-sm z-10">
      <div className="bg-white/80 relative flex justify-center items-center">
        <div className="absolute top-10 bg-white sm:w-115 w-85 flex justify-center py-5 rounded-lg">
          <div className="flex flex-col items-start text-black w-full sm:pl-5 pl-2 pb-12 pt-10">
            <span
              onClick={onClose}
              className="absolute top-5 right-5 hover:bg-gray-400/70 duration-300 active:bg-gray-600 p-2 rounded-full mb-3"
            >
              <X />
            </span>
            <h1 className="text-black md:text-2xl text-xl font-semibold">
              Apply to {selectedJob.company}
            </h1>
            <p className="text-gray-600 py-1">position : {selectedJob.title}</p>

            <form onSubmit={handleSubmit}>
              <label
                htmlFor="fullname"
                className="flex flex-col py-2 font-semibold text-gray-800 pt-7"
              >
                Full Name
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  id="fullname"
                  placeholder="Mary Johnson"
                  required
                  className="border border-gray-300 rounded-lg outline-none focus:border-purple-600 sm:w-100 w-75 p-1.5 font-medium"
                />
              </label>
              <label
                htmlFor="email"
                className="flex flex-col py-2 font-semibold text-gray-800"
              >
                Email Address
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="maryJohnson@gmail.com"
                  className="border border-gray-300 focus:border-purple-600 outline-none rounded-lg p-1.5 font-medium"
                />
              </label>
              <label
                htmlFor="file"
                className="flex flex-col py-2 font-semibold text-gray-800 outline-none"
              >
                Upload Resume
                <input
                  type="file"
                  id="file"
                  onChange={(e) => setResumeName(e.target.files[0]?.name || "")}
                  name="resume"
                  accept=".pdf,.docx,.doc"
                  required
                  className="mt-1 text-sm outline-none text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-600 duration-300 file:text-white hover:file:bg-purple-700 file:cursor-pointer"
                />
              </label>

              <button className="bg-blue-600 rounded-lg px-4 py-1.5 text-lg absolute right-5 bottom-3 text-white ">
                submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplyModal;

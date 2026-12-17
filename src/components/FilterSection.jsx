import React from "react";

const FilterSection = ({
  selectedType,
  setSelectedType,
  setSelectedCategory,
  maxSalary,
  setMaxSalary,
}) => {
  const jobCategory = [
    "Frontend",
    "Design",
    "Web Development",
    "Full Stack",
    "Mobile Development",
    "Backend",
    "Software Development",
  ];

  const jobType = ["Full-Time", "Internship", "Remote"];

  return (
    <div className=" border border-gray-600 px-5 py-10 rounded-lg mx-6 bg-transparent backdrop:blur-2xl">
      <h1 className="capitalize text-2xl border-b pb-2 border-gray-400/40">
        filter roles
      </h1>
      <div className="py-3.5 ">
        <h3 className="text-gray-300 text-[22px]">Category</h3>
        <select
          name="category"
          onChange={(e) => {
            setSelectedCategory(e.target.value);
          }}
          className="border border-gray-700 p-2 text-lg text-gray-400 rounded-xl px-5 my-3 w-full bg-transparent"
        >
          {jobCategory.map((category) => (
            <div key={category}>
              <option value={`${category}`}>{category}</option>
            </div>
          ))}
        </select>
      </div>

      <div className="">
        <h3 className="text-gray-300 text-[22px] pb-3">Type</h3>
        {jobType.map((type) => (
          <label
            key={type}
            htmlFor={type}
            className="flex gap-2 items-center pb-1.5"
          >
            <input
              type="radio"
              name="type"
              id={type}
              value={type}
              checked={selectedType === type}
              onChange={(e) => {
                setSelectedType(e.target.value);
              }}
              className="flex flex-row size-4"
            />
            {type}
          </label>
        ))}
      </div>

      <div className="flex justify-between pt-5 pb-1.5 items-center">
        <h1 className="capitalize text-gray-300 text-[22px] pb-3 ">
          salary range
        </h1>
        <span className="text-gray-300/90">
          Up to{" "}
          <b>
            <u>{maxSalary} </u>
          </b>{" "}
          LPA
        </span>
      </div>
      <input
        className="w-full accent-purple-700"
        type="range"
        step={1}
        min={3}
        max={9}
        value={maxSalary}
        onChange={(e) => setMaxSalary(Number(e.target.value))}
      />

      <button
        className="px-3 py-1 border border-gray-600 bg-gray-900/60 text-white rounded-lg mt-5 active:scale-95 active:bg-black/80 hover:bg-black/40 cursor-pointer"
        onClick={() => {
          setMaxSalary(9);
          setSelectedType("");
          setSelectedCategory("");
        }}
      >
        clear All
      </button>
    </div>
  );
};

export default FilterSection;

import React, { useState } from "react";
import Card from "../components/Card";
import SearchBar from "../components/SearchBar";
import FilterSection from "../components/FilterSection";
import ColoredDIvs from "../components/ColoredDIvs";
import HeadingBox from "../components/HeadingBox";

const Home = ({ savedJobs, setSavedJobs, appliedJobs, setAppliedJobs }) => {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [maxSalary, setMaxSalary] = useState(9);
  return (
    <div className="">
      <ColoredDIvs />
      <div className="relative">
        <HeadingBox />
        <div className="absolute bottom-4 inset-x-0 px-4 flex justify-center">
          <SearchBar
            search={search}
            setSearch={setSearch}
            location={location}
            setLocation={setLocation}
          />
        </div>
      </div>
      <div className="flex w-full justify-center items-start lg:flex-row flex-col gap-10 md:gap-5 lg:gap-0">
        <FilterSection
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          maxSalary={maxSalary}
          setMaxSalary={setMaxSalary}
        />
        <Card
          search={search}
          location={location}
          selectedType={selectedType}
          selectedCategory={selectedCategory}
          maxSalary={maxSalary}
          savedJobs={savedJobs}
          setSavedJobs={setSavedJobs}
          appliedJobs={appliedJobs}
          setAppliedJobs={setAppliedJobs}
        />
      </div>
    </div>
  );
};

export default Home;

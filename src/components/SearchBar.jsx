import { MapPin, Search } from "lucide-react";

const SearchBar = ({ search, setSearch, location, setLocation }) => {
  return (
    <div className="w-full max-w-5xl">
      <div className="my-5 mx-4 md:mx-8">
        <form action="">
          <div className="flex">
            <div className="relative w-full">
              <Search
                className="absolute top-1/2 size-4 md:size-6 md:left-5 left-1 -translate-y-1/2 pointer-events-none"
                color="#9399A2"
              />
              <input
                className="sm:w-full w-full py-2 pl-6 md:py-3.5 md:pl-14 outline-none md:border-2 focus:border-2 border focus:border-purple-700 md:text-[22px] text-[15px] rounded-tl-lg rounded-bl-lg bg-gray-700/80 border-gray-700"
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                }}
                placeholder="Search Role, Company, or Category..."
              />
            </div>
            <div className="relative w-full">
              <MapPin
                className="absolute top-1/2 size-4 md:size-6 md:left-5 left-1 -translate-y-1/2 pointer-events-none"
                color="#9399A2"
              />
              <input
                className="w-full py-2 pl-7 md:py-3.5 border rounded-tr-lg rounded-br-lg md:pl-14 outline-none focus:border-purple-700 md:text-[22px] text-[15px] bg-gray-700/80 md:border-2 border-gray-700"
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                }}
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SearchBar;

import { IoMdSearch } from "react-icons/io";
import { RiArrowDropDownLine } from "react-icons/ri";
import { toast } from "react-hot-toast";

const Filter = ({
  regions,
  subRegions,
  selectedRegion,
  selectedSubRegion,
  onRegionFilter,
  onSubRegionFilter,
  searchText,
  onSearch,
}) => {
  return (
    <div className="w-[90vw] md:w-[92%] flex flex-col md:flex-row md:justify-between items-center mt-14 m-auto">
      <div className="relative searchbar">
        <IoMdSearch className="absolute md:left-8 left-10 top-4 w-6 h-6 text-[#858585] pointer-events-none" />
        <input
          type="text"
          placeholder="Search for a country..."
          value={searchText}
          onChange={(e) => onSearch(e.target.value)}
          className="element text-[15px] text-[#858585] w-[90vw] md:w-[30vw] h-[55px] pl-20 rounded-[8px] shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
        />
      </div>

      <div className="relative filter self-start mt-10 md:mt-0">
        <RiArrowDropDownLine className="absolute w-8 h-6 top-4 right-[1%] pointer-events-none" />
        <select
          value={selectedRegion}
          onChange={(e) => onRegionFilter(e.target.value)}
          className="element cursor-pointer w-[50vw] h-[55px] md:w-[15vw] rounded-[8px] shadow-[0_4px_20px_rgba(0,0,0,0.2)] appearance-none pl-6"
        >
          <option value="">Filter by Region</option>
          {regions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div className="relative filter self-start mt-10 md:mt-0">
        <RiArrowDropDownLine className="absolute w-8 h-6 top-4 right-[0.5%] pointer-events-none" />
        <select
          value={selectedSubRegion}
          onChange={(e) => onSubRegionFilter(e.target.value)}
          onClick={() => {
            if (subRegions.length === 0) {
              toast.error("Please select a region first!");
            }
          }}
          className="element cursor-pointer w-[50vw] md:w-[15vw] h-[55px] rounded-[8px] shadow-[0_4px_20px_rgba(0,0,0,0.2)] appearance-none pl-6 md:pl-6"
        >
          <option value="">Filter by SubRegion</option>
          {subRegions.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Filter;

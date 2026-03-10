import { useEffect, useState } from "react";
import Filter from "../components/Filter";
import Cards from "../components/Cards";
import { ClipLoader } from "react-spinners";
import fetchAllCountries from "../api/FetchAllCountries";

const Home = () => {
  const [cardData, setCardData] = useState([]);
  const [regions, setRegions] = useState([]);
  const [filterData, setFilterData] = useState([]);
  const [subRegions, setSubRegions] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedSubRegion, setSelectedSubRegion] = useState("");
  const [loading, setLoading] = useState(true);
  const [debouncing, setDebouncing] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncing(searchText);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchText]);

  useEffect(() => {
    const fetchCardsDetails = async () => {
      try {
        setLoading(true);
        const data = await fetchAllCountries();
        setCardData(data);
        setFilterData(data);
        const allRegions = [...new Set(data.map((country) => country.region))];
        setRegions(allRegions);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchCardsDetails();
  }, []);

  useEffect(() => {
    if (selectedRegion) {
      const subRegs = cardData
        .filter((c) => c.region === selectedRegion)
        .map((c) => c.subregion);

      setSubRegions([...new Set(subRegs)]);
      setSelectedSubRegion("");
    } else {

      setSubRegions([]);
      setSelectedSubRegion("");
    }
  }, [selectedRegion, cardData]);

  useEffect(() => {
    let filtered = [...cardData];

    if (selectedRegion !== "") {
      filtered = filtered.filter(
        (country) => country.region === selectedRegion
      );
    }
    if (selectedSubRegion !== "") {
      filtered = filtered.filter(
        (country) => country.subregion === selectedSubRegion
      );
    }

    if (debouncing !== "") {
      filtered = filtered.filter((country) =>
        country.name.common.toLowerCase().includes(debouncing.toLowerCase())
      );
    }

    setFilterData(filtered);
  }, [selectedSubRegion, debouncing, selectedRegion, cardData]);

  return (
    <>
      {loading ? (
        <div className="flex justify-center mt-30 min-h-screen">
          <ClipLoader color="#3B82F6" size={80} />
        </div>
      ) : (
        <>
          <Filter
            regions={regions}
            subRegions={subRegions}
            onRegionFilter={(region) => setSelectedRegion(region)}
            onSubRegionFilter={(subregion) => setSelectedSubRegion(subregion)}
            searchText={searchText}
            onSearch={(text) => setSearchText(text)}
          />
          {filterData.length === 0 ? (
            <div className="flex justify-center mt-10 min-h-[60vh]">
              <p className="text-gray-600 dark:text-gray-500 text-xl font-semibold">
                No countries found "
                <span className="text-[#bdb105]">{searchText}</span>"
              </p>
            </div>
          ) : (
            <Cards  cardData={filterData} />
          )}
        </>
      )}
    </>
  );
};

export default Home;

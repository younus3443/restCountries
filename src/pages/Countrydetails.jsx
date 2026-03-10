import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import  fetchCountryByName from "../api/FetchCountryByName";
const CountryDetail = () => {
  const [cardData, setCardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { name } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCardsDetails = async () => {
      try {
        setLoading(true);
        const data = await fetchCountryByName(name);
        setCardData(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchCardsDetails();
  }, [name]);

  if (loading) {
    return (
      <div className="flex justify-center mt-25 min-h-screen">
        <ClipLoader color="#3B82F6" size={80} />
      </div>
    );
  }
//   if (!cardData) {
//   return (
//     <div className="text-center mt-20 text-lg">
//       Country not found
//     </div>
//   );
// }

  return (
    <div
      key={cardData.cca3}
      className="countrydetail flex flex-col md:flex-row md:justify-between items-start mt-10 md:mt-14 w-[80vw] m-auto"
    >
      <div className="img md:w-1/2">
        <img
          src={cardData.flags?.svg}
          alt={cardData.name?.common || "Country flag"}
          className="w-[80vw] md:w-[30vw] h-80"
        />
      </div>

      <div className="details mt-10 md:mt-0 md:w-1/2">
        <div className="name text-[30px] font-[800]">
          {cardData.name?.common}
        </div>

        <div className="regionDetails space-y-10 md:flex md:gap-20">
          <div className="mt-6 space-y-4 md:space-y-2 ">
            <span className="flex gap-2 text-[19px] md:text-[15px] font-[600]">
              Native Name:
              <p className="font-[200]">
                {cardData.name?.nativeName
                  ? Object.values(cardData.name.nativeName)[0].official
                  : cardData.name?.official || "N/A"}
              </p>
            </span>

            <span className="flex gap-2 text-[19px] md:text-[15px] font-[600]">
              Population:
              <p className="font-[200]">
                {cardData.population?.toLocaleString() || "N/A"}
              </p>
            </span>

            <span className="flex gap-2 text-[19px] md:text-[15px] font-[600]">
              Region: <p className="font-[200]">{cardData.region || "N/A"}</p>
            </span>

            <span className="flex gap-2 text-[19px] md:text-[15px] font-[600]">
              Sub Region:{" "}
              <p className="font-[200]">{cardData.subregion || "N/A"}</p>
            </span>

            <span className="flex gap-2 text-[19px] md:text-[15px] font-[600]">
              Capital:{" "}
              <p className="font-[200]">{cardData.capital?.[0] || "N/A"}</p>
            </span>
          </div>

          <div className="space-y-4 md:space-y-2 mt-6">
            <span className="flex gap-2 text-[19px] md:text-[15px] font-[600]">
              Top Level Domain:{" "}
              <p className="font-[200]">{cardData.tld || "N/A"}</p>
            </span>

            <span className="flex gap-2 text-[19px] md:text-[15px] font-[600]">
              Currencies:
              <p className="font-[200]">
                {cardData.currencies
                  ? Object.values(cardData.currencies)
                      .map((country) => `${country.name} (${country.symbol})`)
                      .join(", ")
                  : "N/A"}
              </p>
            </span>

            <span className="flex gap-2 text-[19px] md:text-[15px] font-[600]">
              Languages:
              <p className="font-[200]">
                {cardData.languages
                  ? Object.values(cardData.languages).join(", ")
                  : "N/A"}
              </p>
            </span>
          </div>
        </div>

        <div className="borderContainer md:flex md:gap-4">
          <div className="bordertitle text-[23px] flex md:text-[15px] font-[700] mt-10 md:mt-1 whitespace-nowrap">
            Border Countries:
          </div>

          <div className="borderCountryDetails flex flex-wrap gap-4 text-[20px] md:text-[15px] text-[#3d3d3d] font-[300] mt-8 md:mt-0 w-[80vw] md:w-full mb-10">
            {cardData.borders && cardData.borders.length > 0 ? (
              cardData.borders.map((border) => (
                <button
                  key={border}
                  className="element cursor-pointer px-6 py-1 rounded shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
                  onClick={() => navigate(`/country/${border}`)}
                >
                  {border}
                </button>
              ))
            ) : (
              <span className="element px-6 py-1 rounded shadow-[0_4px_20px_rgba(0,0,0,0.2)]">
                No Borders
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default CountryDetail;

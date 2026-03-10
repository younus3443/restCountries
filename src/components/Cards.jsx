import { useNavigate } from "react-router-dom";

const Cards = ({ cardData }) => {
  const navigate = useNavigate();

  function handleClick(countryName) {
    navigate(`/country/${countryName}`);
  }

  return (
    <>
      <section className="card-container md:max-w-[92%] mt-10 mb-10 grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 justify-items-center m-auto">
        {cardData.map((data) => (
          <div
            key={data.cca3}
            onClick={() => handleClick(data.name.common)}
            className="element cursor-pointer pb-2 text-[16px] mt-5  md:w-[20vw] w-[80vw] rounded-[8px] shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
          >
            <img
              src={data.flags.svg}
              alt=""
              className="rounded-t-[8px] h-45 w-full object-cover"
            />
            <div className="px-10 mt-4 mb-4 ">
              <span className="text-[25px] font-[800]">{data.name.common}</span>
              <div className="population mt-2 font-[600]">
                Population:{" "}
                <span className="text-[15px] font-[300]">
                  {data.population}
                </span>
              </div>
              <div className="region font-[600]">
                Region:{" "}
                <span className="text-[15px] font-[300]">{data.region}</span>
              </div>
              <div className="capital font-[600]">
                Capital:{" "}
                <span className="text-[15px] font-[300]">{data.capital}</span>
              </div>
            </div>
          </div>
        ))}
      </section>
    </>
  );
};

export default Cards;

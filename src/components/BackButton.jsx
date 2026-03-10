import { useNavigate } from "react-router-dom";
import { IoMdArrowBack } from "react-icons/io";

const BackButton = () => {
  const navigate = useNavigate();
  return (
    <>
      <div
        onClick={() => navigate(-1)}
        className="element rounded flex text-[20px] justify-center gap-4 items-center mt-10 w-40 ml-[10vw] cursor-pointer h-12 shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
      >
        <IoMdArrowBack className="w-6 h-6" />
        <button>Back</button>
      </div>
    </>
  );
};

export default BackButton;

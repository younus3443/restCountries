import { useState, useEffect } from "react";
import lightModeMoon from "../assets/icons/light-mode.svg";
import darkModeMoon from "../assets/icons/dark_mode.svg";

const NavBar = () => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <section>
      <div className="navbar element flex justify-between items-center h-[80px] px-6 md:px-14 shadow-md p-4 ">
        <div className="title text-[20px] md:text-[25px] font-[800]">Where is the World?</div>

        <div
          className="toggle text-[18px] flex items-center gap-2 cursor-pointer"
          onClick={toggleDarkMode}
        >
          {darkMode ? (
            <img src={darkModeMoon} alt="Moon" className="w-5 h-5" />
          ) : (
            <img src={lightModeMoon} alt="Moon" className="w-5 h-5" />
          )}
          <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
        </div>
      </div>
    </section>
  );
};

export default NavBar;

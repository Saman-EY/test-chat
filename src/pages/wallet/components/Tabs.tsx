import { useState } from "react";

function Tabs() {
  const [active, setActive] = useState("all");

  return (
    <div className="flex items-center gap-5">
      <button
        onClick={() => setActive("all")}
        className={`hover:bg-(--primaryBlue) hover:text-white transition-all text-[#93949D] px-5 py-2 rounded-xl ${
          active === "all" && "bg-(--primaryBlue) text-white"
        }`}
      >
        همه
      </button>
      <button
        onClick={() => setActive("asc")}
        className={`hover:bg-(--primaryBlue) hover:text-white transition-all text-[#93949D] px-5 py-2 rounded-xl ${
          active === "asc" && "bg-(--primaryBlue) text-white"
        }`}
      >
        افزایش
      </button>
      <button
        onClick={() => setActive("desc")}
        className={`hover:bg-(--primaryBlue) hover:text-white transition-all text-[#93949D] px-5 py-2 rounded-xl ${
          active === "desc" && "bg-(--primaryBlue) text-white"
        }`}
      >
        کاهش
      </button>
    </div>
  );
}

export default Tabs;

import { Link, useNavigate } from "react-router-dom";
import NotifIcon from "../Icons/NotifIcon";
import SupportIcon from "../Icons/SupportIcon";
import NotifNotFillIcon from "../Icons/NotifNotFillIcon";

function UserFeaturesHeader() {
  const navigate = useNavigate();
  const currentPage = window.location.pathname.split("/")[1];
  console.log(currentPage);

  return (
    <div className="bg-white h-24 flex items-center px-6 py-2">
      <button onClick={() => navigate("/tours")}>
        <svg width="10" height="19" viewBox="0 0 10 19" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M0.256281 0.256282C0.597989 -0.0854268 1.15201 -0.0854276 1.49372 0.256281L9.66039 8.42292C9.82448 8.58702 9.91667 8.80958 9.91667 9.04164C9.91667 9.27371 9.82448 9.49627 9.66039 9.66036L1.49372 17.827C1.15201 18.1687 0.59799 18.1687 0.256282 17.827C-0.0854272 17.4853 -0.0854272 16.9313 0.256282 16.5896L7.80423 9.04164L0.256282 1.49372C-0.0854268 1.15201 -0.0854276 0.597992 0.256281 0.256282Z"
            fill="#93949D"
          />
        </svg>
      </button>

      <div className=" w-full flex justify-between max-w-[200px] mx-auto">
        <Link to={"/notifications"} className="flex flex-col gap-2 items-center relative">
          {currentPage === "notifications" ? <NotifIcon fill="red" color="#10A5E7" /> : <NotifNotFillIcon />}

          <span className={`text-[#93949D] ${currentPage === "notifications" && "text-(--primaryBlue)!"} `}>
            اعلان‌ها
          </span>

          <span className="size-5 -right-2 -top-2 bg-red-500 text-white rounded-full flex items-center justify-center absolute">
            1
          </span>
        </Link>
        <Link to={"/tickets"} className="flex flex-col gap-2 items-center">
          <SupportIcon color={currentPage === "tickets" ? "#10A5E7" : ""} />
          <span className={`text-[#93949D] ${currentPage === "tickets" && "text-(--primaryBlue)!"} `}>پشتیبانی</span>
        </Link>
      </div>
    </div>
  );
}

export default UserFeaturesHeader;

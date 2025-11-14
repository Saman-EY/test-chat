import { Link } from "react-router-dom";

function DashHeader() {
  return (
    <div className="bg-white px-3 py-5 flex items-center justify-between shadow-md shadow-[#ececec]">
      <button className="size-13 border border-gray-200 bg-gray-100 flex items-center justify-center rounded-2xl">
        <img src="/public/bars.svg" alt="" />
      </button>

      <div className="flex items-center gap-4">
        <Link
          to={"/wallet"}
          className="size-13 border border-gray-200 relative bg-gray-100 flex items-center justify-center rounded-2xl"
        >
          <img src="/public/wallet.svg" alt="" />
          <span className="size-2 rounded-full absolute top-2 right-2 bg-red-400" />
        </Link>
        <Link to={"/notifications"} className="size-13 border border-gray-200 bg-gray-100 flex items-center justify-center rounded-2xl">
          <img src="/public/notif.svg" alt="" />
        </Link>
      </div>
    </div>
  );
}

export default DashHeader;

// width: 56;
// height: 56;
// angle: 0 deg;
// opacity: 1;
// top: 22px;
// left: 352px;
// border-radius: 18px;
// border-width: 1px;
// padding-top: 8px;
// padding-right: 16px;
// padding-bottom: 8px;
// padding-left: 16px;
// gap: 8px;

import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  return (
    <section className="flex items-center bg-white min-h-25 justify-between px-5">
      <div className="flex items-center gap-5">
        <svg
          onClick={() => navigate("/tickets")}
          width="10"
          height="19"
          viewBox="0 0 10 19"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M0.256281 0.256282C0.597989 -0.0854268 1.15201 -0.0854276 1.49372 0.256281L9.66039 8.42292C9.82448 8.58702 9.91667 8.80958 9.91667 9.04164C9.91667 9.27371 9.82448 9.49627 9.66039 9.66036L1.49372 17.827C1.15201 18.1687 0.59799 18.1687 0.256282 17.827C-0.0854272 17.4853 -0.0854272 16.9313 0.256282 16.5896L7.80423 9.04164L0.256282 1.49372C-0.0854268 1.15201 -0.0854276 0.597992 0.256281 0.256282Z"
            fill="#93949D"
          />
        </svg>

        <div className="flex flex-col gap-1">
          <h6 className="text-[#434349] text-lg">مشکل در سایت</h6>
          <span className="text-(--primaryBlue) text-sm">در انتظار پاسخ</span>
        </div>
      </div>

      <button className="border border-gray-200 rounded-2xl px-5 py-3 text-xs text-[#434349]">بستن تیکت</button>
    </section>
  );
}

export default Header;

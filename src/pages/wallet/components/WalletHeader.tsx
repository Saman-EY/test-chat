import BackBtn from "../../../components/BackBtn";

function WalletHeader() {
  return (
    <section className="bg-white shadow shadow-gray-100 p-7">
      <BackBtn title="کیف پول" />

      <div className="flex flex-col gap-1 justify-center items-center mt-10">
        <span className="text-3xl text-black">150,000,000</span>
        <span className="text-[#93949D]">موجودی (تومان)</span>
      </div>

      <div className="flex justify-center mt-3">
        <button className="text-white bg-(--primaryBlue) flex items-center gap-3 rounded-2xl px-7 h-13 mx-auto">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M12 4C12.5523 4 13 4.6087 13 5.35956V18.6404C13 19.3913 12.5523 20 12 20C11.4477 20 11 19.3913 11 18.6404V5.35956C11 4.6087 11.4477 4 12 4Z"
              fill="white"
            />
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M4 12C4 11.4477 4.60822 11 5.35849 11H18.6415C19.3918 11 20 11.4477 20 12C20 12.5523 19.3918 13 18.6415 13H5.35849C4.60822 13 4 12.5523 4 12Z"
              fill="white"
            />
          </svg>
          افزودن موجودی
        </button>
      </div>
    </section>
  );
}

export default WalletHeader;

function TicketModal({ modal, setModal }: { modal: boolean; setModal: (value: boolean) => void }) {
  if (!modal) return null;
  return (
    <div onClick={() => setModal(false)} className="bg-black/40 fixed inset-0 w-full h-full z-30">
      {/* modal */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl py-5 px-6 fixed w-[90%] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-40"
      >
        {/* title */}
        <div className="flex items-center justify-between border-b border-gray-200 pb-3">
          <h6 className="text-lg text-[#434349] font-semibold">ارتباط با پشتیبانی</h6>

          <button onClick={() => setModal(false)}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M0.21967 0.21967C0.512563 -0.0732233 0.987437 -0.0732233 1.28033 0.21967L5.75 4.68934L10.2197 0.21967C10.5126 -0.0732233 10.9874 -0.0732233 11.2803 0.21967C11.5732 0.512563 11.5732 0.987437 11.2803 1.28033L6.81066 5.75L11.2803 10.2197C11.5732 10.5126 11.5732 10.9874 11.2803 11.2803C10.9874 11.5732 10.5126 11.5732 10.2197 11.2803L5.75 6.81066L1.28033 11.2803C0.987437 11.5732 0.512563 11.5732 0.21967 11.2803C-0.0732233 10.9874 -0.0732233 10.5126 0.21967 10.2197L4.68934 5.75L0.21967 1.28033C-0.0732233 0.987437 -0.0732233 0.512563 0.21967 0.21967Z"
                fill="#93949D"
              />
            </svg>
          </button>
        </div>

        <form className="flex flex-col gap-4 mt-5" action="#">
          <label className="flex flex-col gap-2" htmlFor="">
            <span className="text-[#434349]">موضوع</span>
            <input className="w-full rounded-xl py-3 px-3 border border-[#EEEEF0] bg-[#F4F7F9]" type="text" />
          </label>
          <label className="flex flex-col gap-2" htmlFor="">
            <span className="text-[#434349]">توضیحات</span>
            <textarea
              placeholder="متن توضیحات خود را وارد کنید..."
              rows={4}
              className="w-full text-sm placeholder:text-[#93949D] rounded-xl py-3 px-3 border border-[#EEEEF0] bg-[#F4F7F9] resize-none "
            />
          </label>

          <button onClick={() => setModal(false)} className="bg-(--primaryBlue) text-white py-3 px-2 rounded-2xl mt-5">
            ارسال
          </button>
        </form>
      </div>
    </div>
  );
}

export default TicketModal;

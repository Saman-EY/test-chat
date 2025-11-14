import Header from "./components/Header";
import Messages from "./components/Messages";

function ChatPage() {
  return (
    <section className="flex flex-col min-h-screen">
      <Header />

      <Messages />

      {/* textarea */}
      <section className="bg-white flex items-center gap-2 justify-center min-h-25 mt-auto px-5">
        <button className="bg-[#F4F7F9] border shrink-0 border-[#EEEEF0] size-12 flex items-center justify-center rounded-2xl">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M21.1525 10.8995L12.1369 19.9151C10.0866 21.9653 6.7625 21.9653 4.71225 19.9151C2.662 17.8648 2.662 14.5407 4.71225 12.4904L13.7279 3.47483C15.0947 2.108 17.3108 2.108 18.6776 3.47483C20.0444 4.84167 20.0444 7.05775 18.6776 8.42458L10.0156 17.0866C9.33213 17.7701 8.22409 17.7701 7.54068 17.0866C6.85726 16.4032 6.85726 15.2952 7.54068 14.6118L15.1421 7.01037"
              stroke="#93A8C0"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </button>
        <input
          placeholder="نوشتن پیام..."
          className="border text-xs border-[#EEEEF0] w-full rounded-2xl min-h-12 px-3 bg-[#F4F7F9]"
          type="text"
        />
        <button className="bg-[#F4F7F9] border shrink-0 border-[#EEEEF0] size-12 flex items-center justify-center rounded-2xl">
          <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M1.25043 7.94812L18.1936 0.170481C18.5402 0.0113068 18.9272 -0.0379747 19.3026 0.0292571C19.678 0.0964889 20.0238 0.277013 20.2936 0.546573C20.5847 0.835076 20.7964 1.19388 20.9081 1.58822C21.0198 1.98256 21.0278 2.39907 20.9313 2.79739L19.4278 9.34176H12.0435C11.8754 9.35958 11.7199 9.43897 11.6068 9.56463C11.4938 9.69029 11.4313 9.85333 11.4313 10.0223C11.4313 10.1914 11.4938 10.3544 11.6068 10.4801C11.7199 10.6057 11.8754 10.6851 12.0435 10.7029H19.4278L20.936 17.2454C21.0325 17.6436 21.0245 18.0599 20.9128 18.4541C20.8011 18.8483 20.5894 19.2069 20.2984 19.4953C20.0286 19.7648 19.6828 19.9453 19.3074 20.0126C18.932 20.0798 18.545 20.0305 18.1984 19.8713L1.25043 12.0918C0.873059 11.8931 0.557123 11.5951 0.336728 11.23C0.116332 10.8648 -0.000152588 10.4464 -0.000152588 10.02C-0.000152588 9.59347 0.116332 9.17508 0.336728 8.80995C0.557123 8.44482 0.873059 8.14682 1.25043 7.94812Z"
              fill="#93A8C0"
            />
          </svg>
        </button>
      </section>
    </section>
  );
}

export default ChatPage;

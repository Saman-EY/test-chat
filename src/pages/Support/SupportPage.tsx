import { useState } from "react";
import UserFeaturesHeader from "../../layout/UserFeaturesHeader";
import TicketCard from "./components/TicketCard";
import TicketModal from "./components/TicketModal";

interface Ticket {
  id: number;
  title: string;
  text: string;
  date: string;
}

function SupportPage() {
  const [modal, setModal] = useState(false);

  return (
    <section className="flex flex-col min-h-screen pb-5">
      <UserFeaturesHeader />

      <section className="p-5 flex flex-col gap-3">
        {ticketsData.map((item: Ticket) => (
          <TicketCard key={item.id} data={item} />
        ))}
      </section>

      <div className="px-5 mt-auto">
        <button
          onClick={() => setModal(true)}
          className="flex shadow-[-6px_12px_30px_0px_#10A5E72E,-4px_8px_32px_0px_#00000014] items-center gap-3 bg-(--primaryBlue) text-white px-5 py-4 rounded-2xl w-fit"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M6.3764 17.0279L15.1628 5.66544C15.6403 5.05271 15.8101 4.3443 15.6509 3.62299C15.513 2.96726 15.1097 2.34377 14.5049 1.87079L13.0299 0.699067C11.7459 -0.322163 10.1541 -0.214663 9.2415 0.957057L8.2546 2.23735C8.1273 2.39752 8.1591 2.63402 8.3183 2.76301C8.3183 2.76301 10.812 4.76246 10.8651 4.80546C11.0349 4.96671 11.1622 5.1817 11.1941 5.4397C11.2471 5.94493 10.8969 6.41792 10.377 6.48242C10.1329 6.51467 9.8994 6.43942 9.7297 6.29967L7.1086 4.21423C6.98126 4.11855 6.79025 4.13898 6.68413 4.26798L0.455138 12.3303C0.0518984 12.8355 -0.0860518 13.4913 0.0518982 14.1255L0.847768 17.5762C0.890208 17.7589 1.04939 17.8879 1.24039 17.8879L4.74222 17.8449C5.37891 17.8342 5.97316 17.5439 6.3764 17.0279ZM11.2797 15.9533H16.9898C17.5469 15.9533 18 16.4123 18 16.9766C18 17.5421 17.5469 18 16.9898 18H11.2797C10.7226 18 10.2695 17.5421 10.2695 16.9766C10.2695 16.4123 10.7226 15.9533 11.2797 15.9533Z"
              fill="white"
            />
          </svg>
          تیکت جدید
        </button>
      </div>

      {/* modal */}
      <TicketModal modal={modal} setModal={setModal} />
    </section>
  );
}

export default SupportPage;

const ticketsData = [
  { id: 1, title: "مشکل در بستن پروژه", text: "پاسخ داده شده", date: "امروز" },
  { id: 2, title: "مشکل در بستن پروژه", text: "پاسخ داده شده", date: "امروز" },
  { id: 3, title: "مشکل در بستن پروژه", text: "پاسخ داده شده", date: "امروز" },
  { id: 4, title: "مشکل در بستن پروژه", text: "پاسخ داده شده", date: "امروز" },
];

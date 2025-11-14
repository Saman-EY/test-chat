import { Link } from "react-router-dom";
import SupportIcon from "../../../Icons/SupportIcon";

interface Ticket {
  id: number;
  title: string;
  text: string;
  date: string;
}

function TicketCard({ data }: { data: Ticket }) {
  return (
    <div className="p-5 bg-white rounded-2xl flex items-center gap-3">
      <div className="rounded-full shrink-0 bg-[#DDFBE8] size-15 flex items-center justify-center">
        <SupportIcon color="#2ED573" />
      </div>

      <div className="w-full flex flex-col gap-3">
        <div className="flex items-center justify-between  w-full">
          <Link to={`/tickets/${data.id}`}>{data.title}</Link>
          <span className="text-sm text-[#93949D]">{data.date}</span>
        </div>

        <p className="truncate text-sm text-[#93949D]">{data.text}</p>
      </div>
    </div>
  );
}

export default TicketCard;

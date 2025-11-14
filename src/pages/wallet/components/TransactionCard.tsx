
interface Transaction {
  id: number;
  title: string;
  amount: string;
  date: string;
  time: string;
  type: "up" | "down";
}

function TransactionCard({ data }: { data: Transaction }) {
  return (
    <div className="w-full bg-white rounded-2xl shadow-sm p-4 flex items-center justify-between">
      {/* Arrow */}

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {data.type === "down" ? (
          <img src="/public/arrow-red-down.svg" alt="" />
        ) : (
          <img src="/public/arrow-green-up.svg" alt="" />
        )}
        <span className="text-gray-800 text-sm font-medium">{data.title}</span>
      </div>

      {/* Left Section */}
      <div className="flex  flex-col gap-2">
        <span className={`font-semibold text-sm `}>{data.amount} تومان</span>

        <span className="text-xs text-gray-400">
          {data.time} - {data.date}
        </span>
      </div>
    </div>
  );
}

export default TransactionCard;

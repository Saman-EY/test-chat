interface Message {
  id: number;
  from: string;
  text: string;
  date: string;
  time: string;
}

function RightMessage({ data }: { data: Message }) {
  return (
    <div className="max-w-sm">
      <div className="bg-white rounded-2xl rounded-tr-none p-4 ">
        <p className="text-[#4E4E56] leading-7">
         {data.text}
        </p>
      </div>
      <div className="w-fit mr-auto mt-2 text-sm text-[#767681]">{data.time}</div>
    </div>
  );
}

export default RightMessage;

import { useState } from "react";

function SearchBar() {
  const [search, setSearch] = useState("");

  return (
    <div className="relative">
      <svg
        className="absolute cursor-pointer right-5 bottom-1/2 translate-y-1/2"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M9.80553 17.2961C13.9424 17.2961 17.296 13.9425 17.296 9.80559C17.296 5.66872 13.9424 2.31512 9.80553 2.31512C5.66866 2.31512 2.31506 5.66872 2.31506 9.80559C2.31506 13.9425 5.66866 17.2961 9.80553 17.2961Z"
          stroke="#93949D"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M15.0153 15.4044L17.9519 18.3334"
          stroke="#93949D"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        type="text"
        placeholder="جستجو از بین تور ها..."
        className={`border border-gray-200 text-sm pr-12 focus-within:border-blue-500 active:border-blue-500 outline-0 px-3 w-full h-full py-3 rounded-xl bg-white ${
          search && "border-blue-500!"
        }`}
      />
      {search && (
        <svg
          onClick={() => setSearch("")}
          className="absolute cursor-pointer left-4 bottom-1/2 translate-y-1/2"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M6.34309 6.34313C6.73362 5.9526 7.48061 6.06643 8.01155 6.59737L17.4026 15.9884C17.9335 16.5193 18.0473 17.2663 17.6568 17.6568C17.2663 18.0474 16.5193 17.9335 15.9883 17.4026L6.59734 8.01159C6.0664 7.48065 5.95257 6.73365 6.34309 6.34313Z"
            fill="#3F3F44"
          />
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M6.34309 17.6569C5.95257 17.2664 6.06606 16.5197 6.59658 15.9892L15.9891 6.59666C16.5196 6.06613 17.2663 5.95264 17.6568 6.34317C18.0473 6.73369 17.9338 7.48035 17.4033 8.01087L8.0108 17.4034C7.48027 17.9339 6.73362 18.0474 6.34309 17.6569Z"
            fill="#3F3F44"
          />
        </svg>
      )}
    </div>
  );
}

export default SearchBar;

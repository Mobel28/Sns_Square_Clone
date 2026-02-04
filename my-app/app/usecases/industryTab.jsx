"use client";

export default function IndustryTabs({ active, setActive }) {
  const industries = ["Information Technology", "Healthcare", "FMCG", "HR"];

  return (
    <div className="max-w-6xl mx-auto px-6 mt-10 flex gap-4 flex-wrap">
      {industries.map((item) => (
        <button
          key={item}
          onClick={() => setActive(item)}
          className={`cursor-pointer px-6 py-2 rounded-md transition-all duration-500 ease-in-out
            ${
              active === item
                ? "bg-black text-white"
                : "bg-gray-50 text-gray-800 hover:bg-gray-100 hover:scale-105"
            }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

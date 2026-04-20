"use client";

export default function PromoBanner() {
  return (
    <div className="mx-4 mt-4 rounded-2xl overflow-hidden bg-gradient-to-r from-rose-50 to-red-50 border border-red-100">
      <div className="flex items-center p-4">
        <div className="flex-1">
          <h2 className="text-lg font-extrabold text-zomato-dark leading-tight">
            Delivery
          </h2>
          <h2 className="text-lg font-extrabold text-zomato-red leading-tight">
            Under 30 Mins
          </h2>
          <p className="text-[11px] text-zomato-light-gray mt-1">
            Enjoy fast delivery
            <br />
            on our best items
          </p>
          <button className="mt-3 bg-zomato-red text-white text-xs font-bold px-4 py-1.5 rounded-md">
            ORDER NOW
          </button>
        </div>
        <div className="w-28 h-28 relative">
          <div className="w-full h-full rounded-xl bg-gradient-to-br from-red-200 to-rose-100 flex items-center justify-center">
            <span className="text-4xl">🍔</span>
          </div>
        </div>
      </div>
    </div>
  );
}

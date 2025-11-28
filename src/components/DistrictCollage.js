"use client";
import { Map } from 'lucide-react';

const districtColors = [
  "bg-red-50 text-red-600",
  "bg-blue-50 text-blue-600",
  "bg-green-50 text-green-600",
  "bg-orange-50 text-orange-600",
  "bg-purple-50 text-purple-600",
  "bg-teal-50 text-teal-600",
];

export default function DistrictCollage({ districts }) {
  return (
    <div className="py-12">
      <h3 className="text-2xl font-bold text-center text-slate-800 mb-8">
        District Network
      </h3>

      {/* The Collage Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 container mx-auto px-4">
        {districts.map((name, index) => {
          // Cycle through colors for a vibrant collage look
          const colorClass = districtColors[index % districtColors.length];

          return (
            <div
              key={index}
              className={`${colorClass} rounded-lg p-4 flex flex-col items-center justify-center aspect-square shadow-sm hover:shadow-md transition-all cursor-pointer border border-white/50`}
            >
              {/* In the future, replace this Icon with the actual SVG path of the district */}
              <Map size={32} className="mb-2 opacity-80" />

              <span className="text-xs font-bold text-center uppercase tracking-wider">
                {name}
              </span>
            </div>
          );
        })}
      </div>

      <p className="text-center text-slate-400 text-sm mt-6">
        * Interactive map integration coming soon
      </p>
    </div>
  );
}

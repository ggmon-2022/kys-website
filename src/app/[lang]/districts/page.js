import Link from 'next/link';
import { getDictionary } from '@/lib/get-dictionary';
import { ChevronRight, MapPin, Users } from 'lucide-react';


export const metadata = {
  title: 'District Committees | KYS',
};

export default async function DistrictsPage({ params }) {
  // 1. Unwrap params (Next.js 15 requirement)
  const { lang } = await params;

  // 2. Load the dictionary (This pulls data from en.json or ml.json)
  const dict = await getDictionary(lang);

  // 3. Get the list safely from the dictionary
  const districtList = dict.districts?.list || [];

  return (
    <div className="min-h-screen bg-brand-light pt-32 pb-20">
      <div className="container mx-auto px-6">

        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-brand-dark mb-4">
            {dict.districts.title}
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            {dict.districts.subtitle}
          </p>
          <div className="w-20 h-1 bg-brand-red mx-auto mt-6 rounded-full"></div>
        </div>



        {/* 2. DETAILED LIST SECTION */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-brand-dark mb-8 pl-4 border-l-4 border-brand-red">
            Contact Details
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {districtList.map((district, index) => (
              <Link
                key={index}
                href={`/${lang}/districts/${district}`}
                className="bg-white rounded-xl p-6 border border-slate-200 hover:border-red-200 shadow-sm hover:shadow-xl transition-all group cursor-pointer relative overflow-hidden block"
              >
                {/* Header with Initial */}
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center text-brand-red font-bold text-xl group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
                    {district.charAt(0)}
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-brand-red group-hover:bg-white transition-colors">
                    <ChevronRight size={18} />
                  </div>
                </div>

                {/* District Name */}
                <h3 className="text-xl font-bold text-brand-dark mb-2 group-hover:text-brand-red transition-colors relative z-10">
                  {district}
                </h3>

                {/* Contact Button */}
                <div className="flex items-center gap-2 text-sm text-slate-500 mt-4 group-hover:text-slate-800 transition-colors relative z-10">
                  <Users size={14} />
                  <span>{dict.districts.contact_btn}</span>
                </div>

                {/* Hover Effect Icon */}
                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none">
                  <MapPin size={100} />
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

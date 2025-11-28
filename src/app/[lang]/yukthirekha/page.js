import { getDictionary } from '@/lib/get-dictionary';
import { BookOpen, Download, User, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import PdfViewer from '@/components/PdfViewer'; // Adjusted import path based on common Next.js structure

export const metadata = {
  title: 'Yukthirekha Magazine | KYS',
};

export default async function YukthirekhaPage({ params }) {
  // 1. Unwrap params (Next.js 15 fix)
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <div className="min-h-screen bg-brand-light pt-32 pb-20">
      <div className="container mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-red-100 text-brand-red text-xs font-bold tracking-wider uppercase rounded-full mb-4">
            Official Publication
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark mb-4">
            {dict.yukthirekha.title}
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            {dict.yukthirekha.subtitle}
          </p>
        </div>

        {/* LATEST ISSUE HERO */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100 mb-20 relative overflow-hidden">
          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            {/* Magazine Cover Placeholder */}
            {/* Magazine Cover */}
            <div className="aspect-[3/4] relative rounded-xl shadow-lg overflow-hidden group">
              <Image
                src={dict.yukthirekha.cover_image}
                alt={dict.yukthirekha.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                <span className="text-white font-bold tracking-wider uppercase text-sm">View Issue</span>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-brand-red font-bold uppercase tracking-wider text-sm">
                <BookOpen size={18} />
                {dict.yukthirekha.latest_issue}
              </div>
              <h3 className="text-3xl font-bold text-brand-dark leading-tight">
                Special Edition: Science & Society
              </h3>
              <p className="text-slate-600 leading-relaxed text-lg">
                {dict.yukthirekha.desc}
              </p>

              <div className="flex items-center gap-2 text-slate-500 font-medium">
                <User size={18} />
                {dict.yukthirekha.editor}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="bg-brand-red hover:bg-red-700 text-white px-8 py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-200">
                  {dict.yukthirekha.subscribe_btn} <ArrowRight size={20} />
                </button>
                {/* <button className="border border-slate-300 hover:border-brand-red hover:text-brand-red text-slate-700 px-8 py-4 rounded-lg font-bold transition-all flex items-center justify-center gap-2">
                  <Download size={20} />
                  {dict.yukthirekha.read_btn}
                </button> */}
              </div>
            </div>
          </div>
        </div>


        {/* PDF VIEWER SECTION */}
        <div className="mb-20" id="read-online">
          <h3 className="text-2xl font-bold text-brand-dark mb-8 border-l-4 border-brand-red pl-4">
            Read Online
          </h3>
          {/* <PdfViewer url="/assets/yukthi/pdf/nov2025.pdf" /> */}
        </div>

        {/* ARCHIVES / RECENT ISSUES */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-brand-dark mb-8 border-l-4 border-brand-red pl-4">
            {dict.yukthirekha.archives_title}
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {dict.yukthirekha.issues.map((issue, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="aspect-[3/4] bg-white rounded-xl shadow-sm border border-slate-200 mb-4 group-hover:shadow-md transition-all flex items-center justify-center overflow-hidden relative">
                  <Image
                    src={issue.cover_image}
                    alt={issue.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                </div>
                <h4 className="font-bold text-slate-800 group-hover:text-brand-red transition-colors">
                  {issue.title}
                </h4>
                <p className="text-xs text-slate-500">{issue.date}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

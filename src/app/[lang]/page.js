import Image from 'next/image';
import HeroTimer from '@/components/HeroTimer';
import { getDictionary } from '@/lib/get-dictionary';
import { Calendar, MapPin, ArrowRight, Mic2, BookOpen, Users } from 'lucide-react';

export default async function Home({ params }) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative bg-brand-dark text-white min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-hero-pattern"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-rose-800/90 to-brand-dark/95"></div>

        <div className="container mx-auto px-6 relative z-10 pt-20 flex flex-col items-center text-center">

          {/* 0. TEXT (Restored & Centered) */}

          {/* 1. LOGO (Centered & Huge) */}
          <div className="relative w-64 h-64 md:w-128 md:h-128 mb-8 animate-float">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-brand-red/30 blur-[100px] rounded-full scale-110"></div>

            <Image
              src={dict.hero.logo}
              alt="State Summit 2026 Logo"
              fill
              className="object-contain drop-shadow-2xl relative z-10"
              priority
            />
          </div>

          {/* 2. TIMER (Integrated) */}
          <div className="mb-8 w-full max-w-4xl">
            <HeroTimer targetDate="2026-01-09T09:00:00" labels={{ days: dict.hero.days, hours: dict.hero.hours }} />
          </div>

          {/* 3. EVENT DETAILS (Large Typography) */}
          <div className="space-y-4 mb-8">
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-rose-100">
              <div className="flex items-center gap-3">
                <Calendar size={32} className="text-brand-red" />
                <span className="text-2xl md:text-4xl font-bold tracking-tight">{dict.hero.date}</span>
              </div>
              <div className="hidden md:block w-2 h-2 rounded-full bg-rose-700"></div>
              <div className="flex items-center gap-3">
                <MapPin size={32} className="text-brand-red" />
                <span className="text-2xl md:text-4xl font-bold tracking-tight">{dict.hero.location}</span>
              </div>
            </div>
          </div>

          {/* 4. ACTIONS */}
          <div className="flex flex-col sm:flex-row gap-6">
            {/* <button className="bg-brand-red hover:bg-red-700 text-white px-10 py-5 rounded-full font-bold text-xl transition-all flex items-center justify-center gap-3 shadow-xl shadow-red-900/40 hover:shadow-red-900/60 hover:-translate-y-1">
              {dict.hero.register} <ArrowRight size={24} />
            </button> */}
            <button className="border-2 border-rose-800 hover:bg-rose-900/50 text-rose-100 hover:text-white px-10 py-5 rounded-full font-bold text-xl transition-all backdrop-blur-sm">
              {dict.hero.schedule}
            </button>
          </div>

        </div>
      </section>

      {/* WELCOME SECTION */}
      <section className="py-12 bg-white text-brand-dark">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <span className="inline-block px-4 py-1 bg-red-50 text-brand-red text-xs font-bold tracking-wider uppercase rounded-full mb-6">
            {dict.welcome.tag}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
            {dict.welcome.title}
          </h2>
          <div className="prose prose-lg md:prose-xl mx-auto text-slate-600 leading-relaxed text-left md:text-center">
            <p className="mb-6">
              {dict.welcome.p1}
            </p>
            <p className="mb-6">
              {dict.welcome.p2}
            </p>
            <p className="mb-6">
              {dict.welcome.p3}
            </p>
            <p>
              {dict.welcome.p4}
            </p>
          </div>

          <div className="mt-12 pt-12 border-t border-slate-100">
            <h3 className="text-xl font-bold mb-2">{dict.welcome.committee_title}</h3>
            <p className="text-slate-500 mb-8">{dict.welcome.committee_sub}</p>

            <div className="grid md:grid-cols-2 gap-8 text-left">
              {/* Patrons */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <h4 className="font-bold text-brand-dark mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-brand-red rounded-full"></span>
                  {dict.welcome.summit_details.patrons_title}
                </h4>
                <ul className="space-y-3">
                  {dict.welcome.summit_details.patrons.map((patron, i) => (
                    <li key={i} className="text-sm text-slate-700">
                      <span className="font-semibold block">{patron.name}</span>
                      <span className="text-slate-500 text-xs">{patron.role}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Organizing Committee */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <h4 className="font-bold text-brand-dark mb-4 flex items-center gap-2">
                  <span className="w-1 h-6 bg-brand-dark rounded-full"></span>
                  {dict.welcome.summit_details.committee_title}
                </h4>
                <ul className="space-y-3">
                  {dict.welcome.summit_details.committee.map((member, i) => (
                    <li key={i} className="text-sm text-slate-700">
                      <span className="font-semibold block">{member.name}</span>
                      <span className="text-slate-500 text-xs">{member.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contacts */}
            <div className="mt-8 bg-brand-dark/5 p-6 rounded-2xl border border-brand-dark/10">
              <h4 className="font-bold text-brand-dark mb-4 text-center">
                {dict.welcome.summit_details.contact_title}
              </h4>
              <div className="flex flex-wrap justify-center gap-4">
                {dict.welcome.summit_details.contacts.map((contact, i) => (
                  <a key={i} href={`tel:${contact}`} className="px-4 py-2 bg-white rounded-lg shadow-sm text-brand-red font-bold text-sm hover:bg-brand-red hover:text-white transition-colors flex items-center gap-2">
                    <Mic2 size={16} />
                    {contact}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

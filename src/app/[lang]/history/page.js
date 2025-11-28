import { getDictionary } from '@/lib/get-dictionary';
import Image from 'next/image';
import RenaissanceLeaders from '@/components/RenaissanceLeaders';

export default async function HistoryPage({ params }) {
    const { lang } = await params;
    const dict = await getDictionary(lang);
    const history = dict.history_of_kys;

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <div className="relative bg-brand-dark text-white overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    {/* Placeholder for Hero Image */}
                    <div className="w-full h-full bg-gradient-to-r from-brand-dark to-brand-red/50"></div>
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                    <div className="max-w-3xl">
                        <span className="inline-block px-4 py-1.5 bg-brand-red/20 text-brand-light border border-brand-red/30 text-sm font-bold tracking-wider uppercase rounded-full mb-6 backdrop-blur-sm">
                            {dict.nav.menu.organization}
                        </span>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                            {history.title}
                        </h1>
                        <p className="text-xl text-slate-300 leading-relaxed max-w-2xl">
                            {history.philosophical_background.context}
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">

                {/* Philosophical Background */}
                <section className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1">
                        <h2 className="text-3xl font-bold text-brand-dark mb-6">
                            Philosophical Roots
                        </h2>
                        <div className="prose prose-lg text-slate-600 mb-8">
                            <p>{history.philosophical_background.suppression}</p>
                            <p>{history.philosophical_background.social_conditions}</p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {history.philosophical_background.materialist_schools.map((school, i) => (
                                <span key={i} className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-semibold shadow-sm hover:border-brand-red/30 hover:text-brand-red transition-colors cursor-default">
                                    {school}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div className="order-1 md:order-2 relative h-80 md:h-full min-h-[400px] bg-slate-200 rounded-3xl overflow-hidden shadow-lg">
                        {/* Placeholder for Philosophical Background Image */}
                        <div className="absolute inset-0 flex items-center justify-center text-slate-400 bg-slate-100">
                            <Image
                                src="/assets/history/philosophical_background.jpg"
                                alt="Philosophical Background"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>
                </section>

                {/* Renaissance in Kerala */}
                <section>
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-6">
                            Renaissance in Kerala
                        </h2>
                        <p className="text-lg text-slate-600">
                            {history.renaissance_in_kerala.context}
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {history.renaissance_in_kerala.key_events.map((event, i) => (
                            <div key={i} className="group bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 overflow-hidden flex flex-col">
                                <div className="relative h-48 bg-slate-100 overflow-hidden">
                                    {/* Placeholder for Event Image */}
                                    {event.image ? (
                                        <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-400">
                                            <span className="text-sm">Image: {event.event}</span>
                                        </div>
                                    ) : (
                                        <div className="w-full h-full bg-slate-200"></div>
                                    )}
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-bold text-brand-dark shadow-sm">
                                        {event.year}
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="font-bold text-xl text-slate-900 mb-3 group-hover:text-brand-red transition-colors">
                                        {event.event}
                                    </h3>
                                    {event.description && (
                                        <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">
                                            {event.description}
                                        </p>
                                    )}
                                    {event.leader && (
                                        <div className="pt-4 border-t border-slate-50 mt-auto flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-brand-light flex items-center justify-center text-brand-dark text-xs font-bold">
                                                {event.leader.charAt(0)}
                                            </div>
                                            <span className="text-sm font-medium text-slate-700">{event.leader}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <RenaissanceLeaders leaders={history.renaissance_in_kerala.key_leaders} />
                </section>

                {/* Origins of Rationalist Movement */}
                <section className="bg-brand-dark rounded-3xl overflow-hidden shadow-2xl relative">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-red/20 rounded-full blur-[100px] transform translate-x-1/2 -translate-y-1/2"></div>

                    <div className="grid lg:grid-cols-2 gap-0">
                        <div className="p-8 md:p-16 relative z-10 text-white space-y-8">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                                    Origins of the Movement
                                </h2>
                                <p className="text-brand-light text-lg font-medium">
                                    {history.rationalist_movement_origins.significance}
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <span className="text-2xl">🏛️</span>
                                    </div>
                                    <div>
                                        <label className="text-slate-400 text-xs uppercase tracking-wider font-bold block mb-1">Organization</label>
                                        <h4 className="text-xl font-bold">{history.rationalist_movement_origins.organization}</h4>
                                        <p className="text-slate-400 text-sm">{history.rationalist_movement_origins.location}</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <span className="text-2xl">📅</span>
                                    </div>
                                    <div>
                                        <label className="text-slate-400 text-xs uppercase tracking-wider font-bold block mb-1">Founded On</label>
                                        <h4 className="text-xl font-bold">{history.rationalist_movement_origins.foundation_date}</h4>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                                        <span className="text-2xl">🍽️</span>
                                    </div>
                                    <div>
                                        <label className="text-slate-400 text-xs uppercase tracking-wider font-bold block mb-1">Key Event</label>
                                        <h4 className="text-xl font-bold">{history.rationalist_movement_origins.key_event}</h4>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/5 rounded-xl p-6 border border-white/10 mt-8">
                                <h4 className="text-brand-red font-bold mb-4 uppercase text-sm tracking-wider">Evolution of the Motto</h4>
                                <div className="space-y-4">
                                    <div className="pl-4 border-l-2 border-slate-600">
                                        <p className="text-slate-400 text-xs mb-1">Sree Narayana Guru</p>
                                        <p className="italic text-slate-300">"{history.rationalist_movement_origins.motto_evolution.original_guru_slogan}"</p>
                                    </div>
                                    <div className="pl-4 border-l-2 border-brand-red">
                                        <p className="text-brand-light text-xs mb-1">Sahodaran Ayyappan</p>
                                        <p className="font-bold text-lg">"{history.rationalist_movement_origins.motto_evolution.ayyappan_revision}"</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative bg-slate-800 min-h-[400px] lg:min-h-full">
                            {/* Placeholder for Founder/Event Image */}
                            <div className="absolute inset-0 flex flex-col">
                                <div className="flex-1 bg-slate-700 flex items-center justify-center border-b border-slate-600">
                                    <span className="text-slate-400">Founder: {history.rationalist_movement_origins.founder}</span>
                                </div>
                                <div className="flex-1 bg-slate-700 flex items-center justify-center">
                                    <span className="text-slate-400">Event: {history.rationalist_movement_origins.key_event}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Media & Luminaries */}
                <div className="grid lg:grid-cols-12 gap-8">
                    {/* Media Section */}
                    <div className="lg:col-span-5">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden h-full flex flex-col">
                            <div className="p-8 bg-brand-light/30 border-b border-brand-light/50">
                                <h2 className="text-2xl font-bold text-brand-dark mb-2">Media History</h2>
                                <p className="text-slate-600 text-sm">The voice of the movement</p>
                            </div>
                            <div className="p-8 flex-1 flex flex-col items-center text-center">
                                <div className="w-48 h-64 bg-slate-200 rounded-lg shadow-md mb-8 flex items-center justify-center relative overflow-hidden">
                                    <Image
                                        src={history.media.image}
                                        alt={history.media.publication}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <h3 className="text-2xl font-bold text-brand-dark mb-2">{history.media.publication}</h3>
                                <p className="text-slate-500 font-medium mb-6">Est. {history.media.start_year}</p>
                                <p className="text-slate-700 italic mb-8">"{history.media.impact}"</p>

                                <div className="w-full text-left mt-auto">
                                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Distinguished Editors</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {history.media.editors.map((editor, i) => (
                                            <span key={i} className="px-3 py-1 bg-slate-50 border border-slate-100 text-slate-600 rounded-md text-xs font-medium">
                                                {editor}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Luminaries Section */}
                    <div className="lg:col-span-7">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 h-full">
                            <h2 className="text-2xl font-bold text-brand-dark mb-8">Luminaries</h2>

                            <div className="space-y-10">
                                <div>
                                    <h3 className="flex items-center gap-3 text-lg font-bold text-slate-800 mb-6 pb-2 border-b border-slate-100">
                                        <span className="w-2 h-8 bg-brand-red rounded-full"></span>
                                        Intellectual & Cultural Sphere
                                    </h3>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                        {history.luminaries.intellectual_cultural_sphere.map((person, i) => (
                                            <div key={i} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                                                <div className="w-10 h-10 rounded-full bg-slate-200 flex-shrink-0"></div>
                                                <span className="text-sm font-medium text-slate-700">{person}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h3 className="flex items-center gap-3 text-lg font-bold text-slate-800 mb-6 pb-2 border-b border-slate-100">
                                        <span className="w-2 h-8 bg-brand-dark rounded-full"></span>
                                        Rationalist Sphere
                                    </h3>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                        {history.luminaries.rationalist_sphere.map((person, i) => (
                                            <div key={i} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                                                <div className="w-10 h-10 rounded-full bg-slate-200 flex-shrink-0"></div>
                                                <span className="text-sm font-medium text-slate-700">{person}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

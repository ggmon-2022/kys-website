import { getDictionary } from '@/lib/get-dictionary';
import Image from 'next/image';

export default async function MartyrsPage({ params }) {
    const { lang } = await params;
    const dict = await getDictionary(lang);

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-[90rem] mx-auto">
                <div className="text-center mb-16">
                    <span className="inline-block px-3 py-1 bg-brand-light text-brand-dark text-xs font-bold tracking-wider uppercase rounded-full mb-6">
                        {dict.nav.menu.martyrs}
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold text-brand-dark mb-6">
                        {dict.martyrs.title}
                    </h1>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">
                        {dict.martyrs.desc}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

                    {/* Main Content: Martyrs List */}
                    <div className="lg:col-span-8 flex flex-col gap-8">
                        {dict.martyrs.list.map((martyr, index) => (
                            <div key={index} className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-100 hover:border-red-100 flex flex-col sm:flex-row">
                                {/* Image Placeholder */}
                                {/* Image Placeholder */}
                                <div className="w-full sm:w-48 h-64 sm:h-auto bg-slate-100 relative shrink-0 overflow-hidden">
                                    <Image
                                        src={martyr.image}
                                        alt={martyr.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                </div>

                                <div className="p-8 flex flex-col justify-center flex-1 min-w-0">
                                    <h3 className="font-bold text-2xl text-slate-800 group-hover:text-brand-red transition-colors mb-4">
                                        {martyr.name}
                                    </h3>
                                    <p className="text-slate-600 leading-relaxed text-lg">
                                        {martyr.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Sidebar: Condemnation */}
                    <div className="lg:col-span-4 sticky top-24">
                        <div className="bg-gradient-to-br from-red-50 to-white border border-red-100 rounded-2xl p-8 shadow-sm">
                            <div className="mb-6 text-brand-red opacity-20">
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M14.017 21L14.017 18C14.017 16.8954 13.1216 16 12.017 16H9.01699V12.999L20.017 12.999V8.999L20.017 8.999C20.017 5.68529 17.3307 3 14.017 3H4.01699V3V21H14.017ZM18.017 21V21C19.1216 21 20.017 20.1046 20.017 19V15C20.017 13.8954 19.1216 13 18.017 13H16.017V21H18.017Z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-brand-dark mb-4">
                                {dict.martyrs.condemnation.title}
                            </h3>
                            <p className="text-slate-700 leading-relaxed mb-6 italic">
                                "{dict.martyrs.condemnation.text}"
                            </p>
                            <div className="w-16 h-1 bg-brand-red rounded-full"></div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

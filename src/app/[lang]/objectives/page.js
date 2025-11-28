import { getDictionary } from '@/lib/get-dictionary';

export default async function ObjectivesPage({ params }) {
    const { lang } = await params;
    const dict = await getDictionary(lang);

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="inline-block px-3 py-1 bg-brand-light text-brand-dark text-xs font-bold tracking-wider uppercase rounded-full mb-6">
                        {dict.nav.menu.organization}
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold text-brand-dark mb-4">
                        {dict.objectives.title}
                    </h1>
                    <p className="text-xl text-brand-red font-bold">
                        {dict.objectives.subtitle}
                    </p>
                </div>

                {/* Objectives List */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-8 md:p-12">
                        <ul className="space-y-8">
                            {dict.objectives.list.map((item) => (
                                <li key={item.id} className="flex gap-6 items-start group">
                                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-light flex items-center justify-center text-brand-red font-bold text-xl group-hover:bg-brand-red group-hover:text-white transition-colors duration-300">
                                        {item.id}
                                    </div>
                                    <p className="text-lg text-slate-700 leading-relaxed pt-2">
                                        {item.description}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

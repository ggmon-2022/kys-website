import Link from 'next/link';
import { ArrowLeft, Construction } from 'lucide-react';

export default async function DistrictPage({ params }) {
    const { lang, district } = await params;
    const districtName = decodeURIComponent(district);

    return (
        <div className="min-h-screen bg-brand-light flex flex-col items-center justify-center p-6 text-center">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-12 rounded-3xl shadow-2xl max-w-2xl w-full relative overflow-hidden">

                {/* Decorative Background Elements */}
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-brand-red/20 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-brand-red/10 rounded-full blur-3xl"></div>

                <div className="relative z-10 space-y-8">
                    <div className="w-24 h-24 bg-brand-red/10 rounded-full flex items-center justify-center mx-auto text-brand-red mb-6">
                        <Construction size={48} />
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-4xl md:text-6xl font-extrabold text-brand-dark">
                            {districtName}
                        </h1>
                        <p className="text-xl text-brand-red font-bold uppercase tracking-widest">
                            Coming Soon
                        </p>
                        <p className="text-slate-500 text-lg max-w-md mx-auto">
                            We are currently working on setting up the digital presence for the {districtName} district committee. Stay tuned!
                        </p>
                    </div>

                    <div className="pt-8">
                        <Link
                            href={`/${lang}/districts`}
                            className="inline-flex items-center gap-2 text-brand-dark font-semibold hover:text-brand-red transition-colors"
                        >
                            <ArrowLeft size={20} />
                            Back to Districts
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

import { getDictionary } from '@/lib/get-dictionary';
import Image from 'next/image';

export default async function LeadershipPage({ params }) {
    const { lang } = await params;
    const dict = await getDictionary(lang);

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="inline-block px-3 py-1 bg-brand-light text-brand-dark text-xs font-bold tracking-wider uppercase rounded-full mb-6">
                        {dict.nav.menu.leadership}
                    </span>
                    <h1 className="text-3xl md:text-5xl font-bold text-brand-dark mb-4">
                        {dict.leadership.organization}
                    </h1>
                    <p className="text-xl text-brand-red font-bold mb-2">
                        {dict.leadership.committee_term}
                    </p>
                    <p className="text-slate-500">
                        {dict.leadership.headquarters}
                    </p>
                </div>

                {/* Office Bearers */}
                <div className="mb-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {dict.leadership.office_bearers.map((person, index) => (
                            <PersonCard key={index} person={person} />
                        ))}
                    </div>
                </div>

                {/* Secretariat Members */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-brand-dark mb-8 border-l-4 border-brand-red pl-4">
                        {dict.leadership.secretariat_title}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {dict.leadership.secretariat_members.map((person, index) => (
                            <PersonCard key={index} person={person} />
                        ))}
                    </div>
                </div>

                {/* State Committee Members */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-brand-dark mb-8 border-l-4 border-brand-red pl-4">
                        {dict.leadership.state_committee_title}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {dict.leadership.state_committee_members.map((person, index) => (
                            <PersonCard key={index} person={person} />
                        ))}
                    </div>
                </div>

                {/* Special Invitees */}
                <div className="mb-16">
                    <h2 className="text-2xl font-bold text-brand-dark mb-8 border-l-4 border-brand-red pl-4">
                        {dict.leadership.invitees_title}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {dict.leadership.special_invitees.map((person, index) => (
                            <PersonCard key={index} person={person} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function PersonCard({ person }) {
    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 border border-slate-100 flex items-start gap-4">
            <div className="relative w-20 h-20 shrink-0 rounded-full overflow-hidden bg-slate-100">
                <Image
                    src={person.image}
                    alt={person.name}
                    fill
                    className="object-cover"
                />
            </div>
            <div className="flex-1 min-w-0">
                {person.role && (
                    <span className="text-xs font-bold text-brand-red uppercase tracking-wider block mb-1">
                        {person.role}
                    </span>
                )}
                <h3 className="font-bold text-slate-800 text-lg mb-2 truncate">
                    {person.name}
                </h3>
                <div className="space-y-1 text-sm text-slate-500">
                    <p className="line-clamp-2">{person.address}</p>
                    {person.phone && (
                        <p className="text-slate-400">{person.phone}</p>
                    )}
                    {person.email && (
                        <p className="text-brand-red/80 truncate">{person.email}</p>
                    )}
                </div>
            </div>
        </div>
    );
}

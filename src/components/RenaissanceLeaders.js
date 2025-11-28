"use client";

import { useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';

export default function RenaissanceLeaders({ leaders }) {
    const [selectedLeader, setSelectedLeader] = useState(null);

    return (
        <div className="mt-16 bg-white rounded-2xl p-8 md:p-12 border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold text-brand-dark mb-8 text-center">Key Renaissance Leaders</h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {leaders.map((leader, i) => (
                    <div
                        key={i}
                        onClick={() => setSelectedLeader(leader)}
                        className="flex flex-col items-center gap-3 cursor-pointer group"
                    >
                        <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-slate-100 group-hover:border-brand-red transition-all shadow-sm group-hover:shadow-md">
                            {/* Placeholder Image */}
                            <div className="absolute inset-0 bg-slate-200 flex items-center justify-center text-slate-400 text-2xl font-bold">
                                {leader.name.charAt(0)}
                            </div>
                            {/* Uncomment when real images are available */}
                            <Image
                                src={leader.image}
                                alt={leader.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <span className="text-sm font-medium text-slate-700 text-center group-hover:text-brand-red transition-colors">
                            {leader.name}
                        </span>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {selectedLeader && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden relative animate-in zoom-in-95 duration-200">
                        <button
                            onClick={() => setSelectedLeader(null)}
                            className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 transition-colors z-10"
                        >
                            <X size={20} />
                        </button>

                        <div className="h-48 bg-brand-dark relative">
                            <div className="absolute inset-0 opacity-20 bg-gradient-to-r from-brand-red to-brand-dark"></div>
                            <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
                                <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-slate-200 flex items-center justify-center relative">
                                    <div className="text-4xl font-bold text-slate-400">
                                        {selectedLeader.name.charAt(0)}
                                    </div>
                                    <Image
                                        src={selectedLeader.image}
                                        alt={selectedLeader.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-16 pb-8 px-8 text-center">
                            <h3 className="text-2xl font-bold text-slate-900 mb-2">{selectedLeader.name}</h3>
                            <p className="text-slate-600 leading-relaxed">
                                {selectedLeader.description}
                            </p>
                        </div>
                    </div>
                    {/* Backdrop click to close */}
                    <div className="absolute inset-0 -z-10" onClick={() => setSelectedLeader(null)}></div>
                </div>
            )}
        </div>
    );
}

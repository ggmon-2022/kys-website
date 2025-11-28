'use client';

import { useState } from 'react';

export default function PdfViewer({ url }) {
    const [isLoading, setIsLoading] = useState(true);

    return (
        <div className="w-full h-[800px] bg-slate-100 rounded-lg overflow-hidden border border-slate-200 relative">
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-slate-50 z-10">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-red"></div>
                </div>
            )}
            <iframe
                src={url}
                className="w-full h-full"
                onLoad={() => setIsLoading(false)}
                title="PDF Viewer"
            />
        </div>
    );
}

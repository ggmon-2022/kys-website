import Image from 'next/image';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer({ dict, lang }) {
    return (
        <footer className="relative bg-brand-dark text-slate-300 py-16 overflow-hidden">
            <div className="absolute inset-0 z-0 opacity-80 pointer-events-none">
                <Image
                    src="/images/footer-bg.png"
                    alt="Footer Background"
                    fill
                    className="object-cover"
                    priority
                />
            </div>
            <div className="absolute inset-0 z-0 bg-gradient-to-t from-brand-dark/90 via-brand-dark/40 to-transparent pointer-events-none" />
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

                    {/* Column 1: Brand & About */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-white">
                            {dict.nav.title_main} <span className="text-brand-red">{dict.nav.title_sub}</span>
                        </h3>
                        <p className="text-slate-400 leading-relaxed max-w-sm">
                            {dict.footer.about}
                        </p>
                        <div className="flex gap-4">
                            <SocialIcon icon={<Facebook size={20} />} href="https://www.facebook.com/keralayukthivadisangham/" />
                            {/* <SocialIcon icon={<Twitter size={20} />} href="#" /> */}
                            {/* <SocialIcon icon={<Instagram size={20} />} href="#" /> */}
                            <SocialIcon icon={<Youtube size={20} />} href="https://www.youtube.com/@KeralaYukthivadiSangham" />
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">{dict.footer.quick_links}</h4>
                        <ul className="space-y-4">
                            <FooterLink href={`/${lang}`} label={dict.nav.menu.home} />
                            <FooterLink href={`/${lang}/organization`} label={dict.nav.menu.organization} />
                            <FooterLink href={`/${lang}/districts`} label={dict.nav.menu.districts} />
                            <FooterLink href={`/${lang}/resources`} label={dict.nav.menu.resources} />
                            <FooterLink href={`/${lang}/yukthirekha`} label={dict.nav.menu.magazine} />
                        </ul>
                    </div>

                    {/* Column 3: Contact */}
                    <div>
                        <h4 className="text-lg font-bold text-white mb-6">{dict.footer.contact}</h4>
                        <ul className="space-y-4 text-slate-400">
                            <li className="flex items-start gap-3">
                                <MapPin size={20} className="text-brand-red shrink-0 mt-1" />
                                <span className="whitespace-pre-line">{dict.footer.address}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={20} className="text-brand-red shrink-0" />
                                <span>{dict.footer.phone}</span>
                            </li>
                            {/* <li className="flex items-center gap-3">
                                <Mail size={20} className="text-brand-red shrink-0" />
                                <span>{dict.footer.email}</span>
                            </li> */}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
                    <p>{dict.footer.copyright}</p>
                </div>
            </div>
        </footer>
    );
}

function FooterLink({ href, label }) {
    return (
        <li>
            <Link href={href} className="hover:text-brand-red transition-colors duration-200 block">
                {label}
            </Link>
        </li>
    );
}

function SocialIcon({ icon, href }) {
    return (
        <a
            href={href}
            className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-red hover:text-white transition-all duration-300"
        >
            {icon}
        </a>
    );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { FiFilm, FiTv, FiGithub, FiHeart, FiSend, FiTwitter, FiInstagram, FiMail, FiMapPin } from "react-icons/fi";

const SOCIAL_LINKS = [
    { icon: FiInstagram, href: "#", name: "إنستغرام", color: "hover:bg-pink-600 border-pink-600/20 text-pink-500" },
    { icon: FiTwitter, href: "#", name: "تويتر X", color: "hover:bg-blue-500 border-blue-500/20 text-blue-400" },
    { icon: FiSend, href: "#", name: "تيليغرام", color: "hover:bg-sky-500 border-sky-500/20 text-sky-400" },
    { icon: FiGithub, href: "#", name: "جيت هب", color: "hover:bg-black hover:text-white border-white/20 text-white" }
];

export default function Footer() {
    return (
        <footer className="relative pt-20 pb-8 border-t border-white/5 bg-bg-main overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent shadow-[0_0_30px_rgba(230,57,70,0.5)]" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="page-container relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

                    {/* Brand & Socials (Spans 4 columns on large screens) */}
                    <div className="lg:col-span-5 space-y-8 flex flex-col items-center md:items-start text-center md:text-right">
                        <Link href="/" className="inline-block group">
                            <Image src="/name.png" alt="Logo" width={250} height={250} />
                        </Link>

                        <p className="text-text-secondary text-base leading-relaxed max-w-md">
                            وجهتك الأولى لمشاهدة أحدث الأفلام والمسلسلات العالمية المترجمة بجودة خيالية.
                            تجربة سينمائية لا مثيل لها بانتظارك، مجاناً وبدون إعلانات مزعجة.
                        </p>

                        <div className="flex items-center gap-3">
                            {SOCIAL_LINKS.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    className={`w-12 h-12 rounded-2xl bg-bg-elevated/50 border backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg ${social.color} hover:text-white`}
                                    aria-label={social.name}
                                    title={social.name}
                                >
                                    <social.icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Links (Spans 2 cols) */}
                    <div className="lg:col-span-2 flex flex-col items-center md:items-start">
                        <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-widest relative inline-block">
                            روابط سريعة
                            <span className="absolute -bottom-2 right-0 w-1/2 h-1 bg-primary rounded-full" />
                        </h4>
                        <ul className="space-y-4 text-base font-medium w-full text-center md:text-right">
                            <li><Link href="/movies" className="text-text-secondary hover:text-white hover:translate-x-[-8px] flex items-center justify-center md:justify-start gap-3 transition-all duration-300 group"><FiFilm size={18} className="text-primary group-hover:scale-110 transition-transform" /> الأفلام</Link></li>
                            <li><Link href="/tv" className="text-text-secondary hover:text-white hover:translate-x-[-8px] flex items-center justify-center md:justify-start gap-3 transition-all duration-300 group"><FiTv size={18} className="text-primary group-hover:scale-110 transition-transform" /> المسلسلات</Link></li>
                        </ul>
                    </div>

                    {/* Support Links (Spans 2 cols) */}
                    <div className="lg:col-span-2 flex flex-col items-center md:items-start">
                        <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-widest relative inline-block">
                            المساعدة
                            <span className="absolute -bottom-2 right-0 w-1/2 h-1 bg-primary rounded-full" />
                        </h4>
                        <ul className="space-y-4 text-base font-medium w-full text-center md:text-right">
                            <li><Link href="/privacy" className="text-text-secondary hover:text-white hover:translate-x-[-8px] cursor-pointer inline-block transition-all duration-300">سياسة الخصوصية</Link></li>
                            <li><Link href="/terms" className="text-text-secondary hover:text-white hover:translate-x-[-8px] cursor-pointer inline-block transition-all duration-300">شروط الاستخدام</Link></li>
                            <li><Link href="/contact" className="text-text-secondary hover:text-white hover:translate-x-[-8px] cursor-pointer inline-block transition-all duration-300">تواصل معنا</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info / Newsletter (Spans 3 cols) */}
                    <div className="lg:col-span-3 flex flex-col items-center md:items-start w-full">
                        <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-widest relative inline-block">
                            التواصل
                            <span className="absolute -bottom-2 right-0 w-1/2 h-1 bg-primary rounded-full" />
                        </h4>

                        <div className="space-y-5 w-full">
                            <div className="flex items-center justify-center md:justify-start gap-3 text-text-secondary">
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary">
                                    <FiMail size={18} />
                                </div>
                                <span>beshirswed07@gmail.com</span>
                            </div>

                            <div className="flex items-center justify-center md:justify-start gap-3 text-text-secondary border-b border-white/5 pb-6">
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary">
                                    <FiMapPin size={18} />
                                </div>
                                <span>سوريا — دمشق</span>
                            </div>

                            <p className="text-xs text-text-dim text-center md:text-right leading-relaxed pt-2">
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col-reverse md:flex-row items-center justify-between gap-6">
                    <p className="text-text-dim text-sm font-medium text-center md:text-right">
                        © {new Date().getFullYear()} <span className="text-white font-bold tracking-wider">SYRBEAST</span>. جميع الحقوق محفوظة.
                    </p>

                    <div className="flex items-center gap-2 text-text-secondary text-sm font-bold bg-white/5 px-4 py-2 rounded-full border border-white/10 backdrop-blur-sm">
                        <span>صُنع بحـب</span>
                        <FiHeart size={16} className="text-primary fill-primary animate-pulse drop-shadow-[0_0_5px_rgba(230,57,70,0.8)]" />
                        <span>في سوريا</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

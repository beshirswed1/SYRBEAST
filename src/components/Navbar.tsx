"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    FiSearch, FiX, FiMenu, FiFilm, FiTv, FiHome,
    FiActivity, FiInstagram, FiTwitter, FiSend,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const NAV_LINKS = [
    { href: "/", label: "الرئيسية", icon: FiHome },
    { href: "/movies", label: "أفلام", icon: FiFilm },
    { href: "/tv", label: "مسلسلات", icon: FiTv },
];

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const t = setTimeout(() => {
            setMobileOpen(false);
            setSearchOpen(false);
        }, 0);
        return () => clearTimeout(t);
    }, [pathname]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
            setSearchQuery("");
            setSearchOpen(false);
        }
    };

    return (
        <>
            <nav
                className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 py-3 ${scrolled
                    ? "glass shadow-2xl shadow-black/40"
                    : "bg-gradient-to-b from-bg-dark/95 via-bg-dark/40 to-transparent"
                    }`}
            >
                <div className="page-container">
                    <div className="flex items-center justify-between h-14">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-2 group relative">

                            <div className="flex flex-col">
                                <Image src="/logo.png" alt="Logo" width={100} height={100} />


                            </div>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center gap-2">
                            {NAV_LINKS.map((link) => {
                                const isActive =
                                    pathname === link.href ||
                                    (link.href !== "/" && pathname.startsWith(link.href));
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className="relative group/nav px-5 py-2.5"
                                    >
                                        <div
                                            className={`flex items-center gap-2 text-sm font-bold tracking-tight transition-colors duration-300 ${isActive
                                                ? "text-primary"
                                                : "text-text-secondary group-hover/nav:text-white"
                                                }`}
                                        >
                                            <link.icon size={16} />
                                            {link.label}
                                        </div>
                                        {isActive && (
                                            <motion.div
                                                layoutId="active-nav"
                                                className="absolute bottom-0 inset-x-5 h-[3px] bg-primary rounded-full shadow-[0_0_10px_rgba(230,57,70,0.5)]"
                                            />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>

                        {/* Actions Area */}
                        <div className="flex items-center gap-3">
                            {/* Animated Search Input */}
                            <AnimatePresence>
                                {searchOpen && (
                                    <motion.form
                                        initial={{ width: 0, opacity: 0 }}
                                        animate={{ width: 280, opacity: 1 }}
                                        exit={{ width: 0, opacity: 0 }}
                                        onSubmit={handleSearch}
                                        className="relative hidden sm:block"
                                    >
                                        <input
                                            type="text"
                                            placeholder="ابحث عن أفلام، مسلسلات…"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="w-full bg-bg-elevated/80 border border-white/10 rounded-2xl py-3 pl-12 pr-6 text-sm text-white placeholder:text-text-dim outline-none backdrop-blur-md focus:border-primary-hover focus:ring-4 focus:ring-primary/10 transition-all"
                                            autoFocus
                                        />
                                        <FiSearch
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim"
                                            size={16}
                                        />
                                    </motion.form>
                                )}
                            </AnimatePresence>

                            <button
                                onClick={() => setSearchOpen(!searchOpen)}
                                className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-300 border ${searchOpen
                                    ? "bg-primary border-primary text-white"
                                    : "bg-bg-elevated/40 border-white/5 text-text-secondary hover:bg-bg-elevated hover:text-white"
                                    }`}
                                aria-label="بحث"
                            >
                                {searchOpen ? <FiX size={20} /> : <FiSearch size={20} />}
                            </button>

                            <div className="hidden sm:block w-px h-6 bg-white/10 mx-1" />

                            {/* Mobile menu toggle */}
                            <button
                                onClick={() => setMobileOpen(!mobileOpen)}
                                className="md:hidden w-11 h-11 rounded-2xl flex items-center justify-center bg-bg-elevated/40 border border-white/5 text-text-secondary hover:text-white"
                                aria-label="القائمة"
                            >
                                {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Sidebar */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-40 md:hidden bg-black/60 backdrop-blur-sm"
                        onClick={() => setMobileOpen(false)}
                    >
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="absolute right-0 top-0 h-full w-[80%] max-w-[320px] bg-bg-main border-l border-white/5 p-8 flex flex-col gap-10"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Mobile Logo */}
                            <Link
                                href="/"
                                className="flex items-center gap-3"
                                onClick={() => setMobileOpen(false)}
                            >
                                <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                                    <FiActivity className="text-white" size={18} />
                                </div>
                                <span className="text-xl font-bold tracking-tight italic">
                                    SYRBEAST
                                </span>
                            </Link>

                            {/* Mobile Search */}
                            <form onSubmit={handleSearch} className="relative">
                                <input
                                    type="text"
                                    placeholder="ابحث هنا…"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-bg-elevated border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder:text-text-dim outline-none focus:border-primary/50"
                                />
                                <FiSearch
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dim"
                                    size={16}
                                />
                            </form>

                            {/* Mobile Nav Links */}
                            <div className="flex flex-col gap-2">
                                {NAV_LINKS.map((link) => {
                                    const isActive =
                                        pathname === link.href ||
                                        (link.href !== "/" && pathname.startsWith(link.href));
                                    return (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            className={`flex items-center gap-4 px-5 py-4 rounded-2xl text-base font-extrabold transition-all duration-300 ${isActive
                                                ? "bg-primary text-white shadow-xl shadow-primary/20"
                                                : "text-text-secondary hover:bg-white/5 hover:text-white"
                                                }`}
                                        >
                                            <link.icon size={20} />
                                            {link.label}
                                        </Link>
                                    );
                                })}
                            </div>

                            {/* Footer */}
                            <div className="mt-auto space-y-4">
                                <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest text-center">
                                    SYRBEAST v1.2
                                </p>
                                <div className="h-px bg-white/5" />
                                <div className="flex items-center justify-center gap-6 text-text-dim">
                                    <FiInstagram size={18} />
                                    <FiTwitter size={18} />
                                    <FiSend size={18} />
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

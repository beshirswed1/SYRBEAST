"use client";

import Link from "next/link";
import { FiChevronLeft, FiHome } from "react-icons/fi";

export interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface Props {
    items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: Props) {
    return (
        <nav
            aria-label="Breadcrumb"
            dir="rtl" // لضمان توافق الاتجاه مع اللغة العربية
            className="inline-flex items-center mb-6 w-max max-w-full overflow-x-auto hide-scrollbar"
        >
            <ol className="flex items-center text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap px-4 py-2.5 rounded-2xl bg-black/20 border border-white/5 shadow-lg backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-500">

                {/* العنصر الأول: الرئيسية */}
                <li className="flex items-center">
                    <Link
                        href="/"
                        className="flex items-center gap-1.5 hover:text-primary transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-primary/50 rounded-lg p-1"
                        aria-label="الرئيسية"
                    >
                        <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-transform duration-300">
                            <FiHome size={12} className="group-hover:text-primary transition-colors duration-300" />
                        </div>
                        <span className="group-hover:text-white transition-colors duration-300">الرئيسية</span>
                    </Link>
                </li>

                {/* العناصر المتغيرة (المسار) */}
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;

                    return (
                        <li key={index} className="flex items-center">
                            {/* أيقونة الفصل بين العناصر */}
                            <FiChevronLeft size={14} className="mx-2 text-gray-500 flex-shrink-0" />

                            {/* العنصر */}
                            {isLast || !item.href ? (
                                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 border border-white/10 shadow-inner">
                                    <span
                                        className="text-white drop-shadow-md truncate max-w-[150px] sm:max-w-md cursor-default"
                                        aria-current="page"
                                    >
                                        {item.label}
                                    </span>
                                </div>
                            ) : (
                                <Link
                                    href={item.href}
                                    className="hover:text-primary hover:bg-white/5 px-2 py-1 rounded-lg transition-all duration-300 truncate max-w-[120px] sm:max-w-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                                >
                                    {item.label}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
"use client";

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import { FiMail, FiMapPin, FiSend, FiMessageSquare, FiUser, FiCheckCircle, FiLoader } from "react-icons/fi";

const contactInfo = [
    {
        id: 1,
        title: "البريد الإلكتروني",
        value: "beshirswed07@gmail.com",
        icon: FiMail,
        link: "mailto:beshirswed07@gmail.com",
        color: "group-hover:text-blue-400 group-hover:bg-blue-400/10 border-blue-400/20"
    },
    {
        id: 2,
        title: "الموقع",
        value: "سوريا — دمشق",
        icon: FiMapPin,
        link: "#",
        color: "group-hover:text-primary group-hover:bg-primary/10 border-primary/20"
    }
];

export default function ContactPage() {
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const formRef = useRef<HTMLFormElement>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formRef.current) return;

        setStatus("loading");

        try {
            await emailjs.sendForm(
                process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID",
                process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
                formRef.current,
                process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY"
            );
            setStatus("success");
            setFormData({ name: "", email: "", message: "" });
            setTimeout(() => setStatus("idle"), 3000);
        } catch (error) {
            console.error("EmailJS Error:", error);
            setStatus("error");
            setTimeout(() => setStatus("idle"), 3000);
        }
    };

    return (
        <div className="relative min-h-screen pt-32 pb-20 bg-bg-dark overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[200px] rounded-full pointer-events-none" />

            <div className="page-container relative z-10 max-w-6xl">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-6 drop-shadow-md">
                        تواصل <span className="text-primary italic">معنا</span>
                    </h1>
                    <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
                        نحن دائماً هنا للاستماع إليك. سواء كان لديك اقتراح، مشكلة تقنية، أو ترغب فقط في إلقاء التحية، لا تتردد في مراسلتنا.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-start">
                    {/* Contact Info Cards */}
                    <div className="flex flex-col gap-6">
                        {contactInfo.map((info, i) => (
                            <motion.a
                                key={info.id}
                                href={info.link}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: i * 0.15 }}
                                className={`flex items-center gap-6 p-8 rounded-3xl bg-bg-elevated/40 backdrop-blur-md border border-white/5 hover:border-white/10 transition-all duration-300 group hover:-translate-y-2 hover:shadow-2xl`}
                            >
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-white/5 border border-white/5 text-white transition-all duration-500 shadow-inner ${info.color}`}>
                                    <info.icon size={28} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-sm font-bold text-text-dim uppercase tracking-widest mb-2">
                                        {info.title}
                                    </h3>
                                    <p className="text-xl font-semibold text-white group-hover:text-primary transition-colors truncate">
                                        {info.value}
                                    </p>
                                </div>
                            </motion.a>
                        ))}

                        {/* Decoration Block */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="flex-1 rounded-3xl bg-gradient-to-br from-primary/20 to-bg-dark border border-primary/20 p-8 relative overflow-hidden hidden lg:flex flex-col justify-end"
                        >
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/40 blur-3xl rounded-full" />
                            <h3 className="text-3xl font-black text-white mb-2 relative z-10 italic">SYRBEAST</h3>
                            <p className="text-primary/80 font-bold tracking-wide relative z-10">لستم مجرد مستخدمين، أنتم عائلتنا.</p>
                        </motion.div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-bg-elevated/50 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden shadow-2xl"
                    >
                        <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />

                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">أرسل لنا رسالة</h2>

                        <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6 relative">
                            <AnimatePresence>
                                {status === "success" && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-bg-elevated rounded-2xl backdrop-blur-md"
                                    >
                                        <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mb-4 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
                                            <FiCheckCircle size={40} />
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-2">تم الإرسال بنجاح!</h3>
                                        <p className="text-text-secondary">شكراً لتواصلك معنا، سنقوم بالرد عليك قريباً.</p>
                                    </motion.div>
                                )}
                                {status === "error" && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-bg-elevated rounded-2xl backdrop-blur-md"
                                    >
                                        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4 shadow-[0_0_30px_rgba(230,57,70,0.3)]">
                                            <FiMessageSquare size={40} />
                                        </div>
                                        <h3 className="text-2xl font-bold text-white mb-2">فشل الإرسال!</h3>
                                        <p className="text-text-secondary">يرجى التحقق من إعدادات EmailJS والمحاولة مجدداً.</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <div className="group relative">
                                <div className="absolute top-1/2 right-4 -translate-y-1/2 text-text-dim group-focus-within:text-primary transition-colors">
                                    <FiUser size={20} />
                                </div>
                                <input
                                    type="text"
                                    name="user_name"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="الاسم الكامل"
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pr-12 pl-4 text-white placeholder:text-text-dim focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                />
                            </div>

                            <div className="group relative">
                                <div className="absolute top-1/2 right-4 -translate-y-1/2 text-text-dim group-focus-within:text-primary transition-colors">
                                    <FiMail size={20} />
                                </div>
                                <input
                                    type="email"
                                    name="user_email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="البريد الإلكتروني"
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pr-12 pl-4 text-white placeholder:text-text-dim focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                />
                            </div>

                            <div className="group relative">
                                <div className="absolute top-4 right-4 text-text-dim group-focus-within:text-primary transition-colors">
                                    <FiMessageSquare size={20} />
                                </div>
                                <textarea
                                    name="message"
                                    required
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    placeholder="كيف يمكننا مساعدتك؟"
                                    rows={5}
                                    className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pr-12 pl-4 text-white placeholder:text-text-dim focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={status === "loading"}
                                className="mt-2 flex items-center justify-center gap-3 w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-[0_0_20px_rgba(230,57,70,0.3)] hover:shadow-[0_0_30px_rgba(230,57,70,0.5)] active:scale-[0.98] disabled:opacity-70 disabled:pointer-events-none"
                            >
                                {status === "loading" ? (
                                    <>
                                        <FiLoader size={22} className="animate-spin" />
                                        جاري الإرسال...
                                    </>
                                ) : (
                                    <>
                                        <FiSend size={22} className="rotate-180" />
                                        إرسال الرسالة
                                    </>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

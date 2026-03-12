"use client";

import { motion } from "framer-motion";
import { FiFileText, FiAlertTriangle, FiBookOpen, FiGlobe, FiTarget, FiCheckCircle } from "react-icons/fi";

const terms = [
    {
        id: 1,
        title: "قبول الشروط",
        icon: FiCheckCircle,
        content: "بدخولك لموقع SYRBEAST واستخدامه، فإنك تقر وتوافق على جميع الشروط والأحكام المذكورة. إذا كنت غير موافق، يرجى التوقف عن استخدام الموقع."
    },
    {
        id: 2,
        title: "مجانية واستخدام غير تجاري",
        icon: FiTarget,
        content: "الخدمة مقدمة كلياً بشكل مجاني. لا يحق لأي جهة استغلال محتوى الموقع لأغراض تجارية أو إعادة بيع أي من الخدمات المتاحة."
    },
    {
        id: 3,
        title: "توفير المحتوى",
        icon: FiGlobe,
        content: "نحن نستخدم مصادر إنترنت عامة لعرض المحتوى ولا نستضيف أو نرفع أي ملفات فيديو على خوادمنا. نحن نعمل كمحرك بحث مخصص يجمع الروابط المتاحة مسبقاً."
    },
    {
        id: 4,
        title: "حقوق النشر والملكية",
        icon: FiBookOpen,
        content: "جميع الصور والمعلومات والبيانات الوصفية الواردة في الموقع مستمدة بفخر من TMDB من خلال الـ API الخاصة بهم، مع احترام كامل لشروط استخدامهم."
    },
    {
        id: 5,
        title: "إخلاء المسؤولية",
        icon: FiAlertTriangle,
        content: "الموقع لا يتحمل أي مسؤولية قانونية عن صحة أو موثوقية المحتوى. إنك تتحمل المسؤولية الكاملة عن استخدام الخدمة وتتحمل أي مخاطر ناتجة."
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 80, damping: 15 } }
};

export default function TermsPage() {
    return (
        <div className="relative min-h-screen pt-32 pb-20 bg-bg-dark overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-primary/10 blur-[200px] rounded-full pointer-events-none mix-blend-screen" />
            <div className="absolute bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-blue-500/10 blur-[200px] rounded-full pointer-events-none mix-blend-screen" />

            <div className="page-container relative z-10 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "circOut" }}
                    className="flex flex-col items-center justify-center text-center mb-16"
                >
                    <div className="relative mb-8">
                        <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
                        <div className="relative flex items-center justify-center w-24 h-24 rounded-3xl bg-bg-elevated border border-white/10 text-primary shadow-[0_0_50px_rgba(230,57,70,0.3)]">
                            <FiFileText size={48} />
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight drop-shadow-xl">
                        شروط <span className="text-primary italic px-2">الاستخدام</span>
                    </h1>
                    <p className="text-lg text-text-secondary max-w-3xl leading-relaxed">
                        يُرجى قراءة هذه الشروط بعناية شديدة قبل البدء في تصفح مكتبتنا السينمائية. هدفنا توفير خدمة شفافة وعادلة للجميع.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                >
                    {terms.map((term, index) => (
                        <motion.div
                            key={term.id}
                            variants={itemVariants}
                            whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(230,57,70,0.25)" }}
                            className={`p-8 rounded-3xl backdrop-blur-xl border border-white/5 transition-all duration-300 relative overflow-hidden group ${index === terms.length - 1 ? "lg:col-span-2 lg:max-w-3xl lg:mx-auto" : "bg-bg-elevated/40"
                                }${index === terms.length - 1 && "bg-gradient-to-br from-bg-elevated/60 to-primary/5 border-primary/20"}`}
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 group-hover:bg-primary/10 transition-colors duration-500" />

                            <div className="flex items-center gap-5 mb-6">
                                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:text-primary group-hover:scale-110 transition-all duration-300 shadow-md">
                                    <term.icon size={22} />
                                </div>
                                <h3 className="text-xl md:text-2xl font-bold text-white tracking-wide group-hover:text-primary transition-colors">
                                    {term.title}
                                </h3>
                            </div>
                            <p className="text-base text-text-secondary leading-loose">
                                {term.content}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 1 }}
                    className="mt-20 flex flex-col items-center justify-center text-center"
                >
                    <div className="w-16 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full mb-8" />
                    <p className="text-text-dim text-sm font-semibold tracking-wider">
                        استمرار استخدامك للموقع يُعد إقراراً بالموافقة الكاملة
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

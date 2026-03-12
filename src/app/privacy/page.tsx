"use client";

import { motion } from "framer-motion";
import { FiShield, FiLock, FiEye, FiDatabase, FiCheckCircle } from "react-icons/fi";

const policies = [
    {
        id: 1,
        title: "ما هي المعلومات التي نجمعها؟",
        icon: FiDatabase,
        content: "نحن في SYRBEAST نحترم خصوصيتك. نحن لا نطلب أي معلومات شخصية كالتسجيل أو البطاقات الائتمانية. البيانات التي نجمعها تقتصر على ملفات تعريف الارتباط (Cookies) لتحسين تجربة تصفحك وتحليلات الاستخدام البسيطة لمعرفة الصفحات الأكثر زيارة."
    },
    {
        id: 2,
        title: "كيف نستخدم معلوماتك؟",
        icon: FiEye,
        content: "المعلومات غير الشخصية التي نجمعها تُستخدم فقط لتحسين أداء الموقع وسرعة استجابته. نحن لا نقوم ببيع أو مشاركة أو تأجير بيانات التصفح الخاصة بك لأي طرف ثالث مهما كان السبب."
    },
    {
        id: 3,
        title: "حماية البيانات والأمان",
        icon: FiLock,
        content: "نحن نستخدم أحدث تقنيات التشفير مثل SSL لضمان أن اتصالك بالموقع آمن تماماً. لا يتم تخزين أي بيانات حساسة على خوادمنا حيث نعمل كمنصة عرض فقط، دون الحاجة لحسابات مستخدمين."
    },
    {
        id: 4,
        title: "موافقتك والتغييرات على السياسة",
        icon: FiCheckCircle,
        content: "باستخدامك لموقع SYRBEAST، فإنك توافق على سياسة الخصوصية الخاصة بنا. قد نقوم بتحديث هذه السياسة من وقت لآخر، وسيتم نشر أي تغييرات في هذه الصفحة بشكل فوري لمراجعتها."
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100, damping: 12 } }
};

export default function PrivacyPage() {
    return (
        <div className="relative min-h-screen pt-32 pb-20 bg-bg-dark overflow-hidden">
            {/* Background Effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="page-container relative z-10 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 text-primary mb-6 shadow-[0_0_30px_rgba(230,57,70,0.2)]">
                        <FiShield size={40} />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight drop-shadow-md">
                        سياسة <span className="text-primary">الخصوصية</span>
                    </h1>
                    <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
                        نحن نأخذ خصوصيتك على محمل الجد. توضح هذه الصفحة كيف نتعامل مع بياناتك وأمانك أثناء استمتاعك بتجربة المشاهدة على منصتنا.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="space-y-6"
                >
                    {policies.map((policy) => (
                        <motion.div
                            key={policy.id}
                            variants={itemVariants}
                            whileHover={{ scale: 1.01, rotateX: 2 }}
                            className="bg-bg-elevated/40 backdrop-blur-xl border border-white/5 rounded-3xl p-8 hover:border-primary/30 transition-all duration-500 shadow-xl group"
                            style={{ perspective: "1000px" }}
                        >
                            <div className="flex flex-col md:flex-row gap-6 items-start">
                                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white group-hover:text-primary group-hover:bg-primary/10 transition-colors duration-300 shadow-inner border border-white/10 group-hover:border-primary/20">
                                    <policy.icon size={26} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-white mb-4 tracking-tight group-hover:text-primary transition-colors duration-300">
                                        {policy.title}
                                    </h3>
                                    <p className="text-base text-text-secondary leading-loose">
                                        {policy.content}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="mt-16 text-center text-text-dim text-sm"
                >
                    آخر تحديث: {new Date().toLocaleDateString("ar-EG", { year: "numeric", month: "long" })}
                </motion.div>
            </div>
        </div>
    );
}

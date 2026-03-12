import Link from "next/link";
import { FiHome } from "react-icons/fi";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="text-center">
                <div className="text-7xl font-extrabold text-primary mb-3">404</div>
                <h1 className="text-xl font-bold mb-2">الصفحة غير موجودة</h1>
                <p className="text-text-secondary text-sm mb-8 max-w-sm mx-auto">الصفحة التي تبحث عنها غير موجودة أو تم حذفها.</p>
                <Link href="/" className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm">
                    <FiHome size={16} /> العودة للرئيسية
                </Link>
            </div>
        </div>
    );
}

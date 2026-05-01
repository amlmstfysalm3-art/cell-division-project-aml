import "./globals.css";
import Link from 'next/link';

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-gray-50">
        <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50 h-20 flex items-center px-8 justify-between border-b-2 border-blue-100">
          <div className="font-bold text-2xl text-blue-800">درس: الانقسام الخلوي</div>

          <div className="flex gap-2">
            <Link href="/" className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition font-medium border border-blue-200">الصفحه الرئيسيه</Link>
            <Link href="/objectives" className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition font-medium border border-blue-200">اهداف الدرس</Link>
            <Link href="/mitosis" className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition font-medium border border-blue-200">الانقسام الميتوزي</Link>
            
            {/* زر الميوزي - سيفتح صفحة الشرح */}
            <Link href="/meiosis" className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition font-medium border border-blue-200">الانقسام الميوزي</Link>

            {/* زر الملخص - سيفتح صفحة الجداول المقارنة */}
            <Link href="/meiosis/summary" className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition font-medium border border-blue-200">ملخص الدرس</Link>
            
            <Link 
  href="/quiz" 
  className="bg-blue-50 text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition font-medium border border-blue-200"
>
  الاختبارات
</Link>
          </div>
        </nav>

        <main className="pt-24 min-h-screen">{children}</main>
      </body>
    </html>
  );
}
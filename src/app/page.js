import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white text-center p-5" dir="rtl">
      
      <h1 className="text-6xl font-bold text-blue-600 mb-10">درس: الانقسام الخلوي</h1>
      
      {/* 🖼️ الصورة الرئيسية */}
      <div className="mb-10">
        <img 
          src="/images/hero.png" 
          alt="انقسام خلوي"
          className="w-full max-w-lg rounded-3xl shadow-2xl border-4 border-blue-50"
        />
      </div>

      {/* صف الأزرار السريعة */}
      <div className="flex gap-6 mb-10">
        <Link href="/mitosis">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition shadow-lg text-lg font-bold">
            الانقسام الميتوزي
          </button>
        </Link>

        <Link href="/meiosis">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition shadow-lg text-lg font-bold">
            الانقسام الميوزي
          </button>
        </Link>
      </div>

      {/* زر البداية التقليدي من الأول */}
      <Link href="/objectives">
        <button className="text-blue-600 hover:underline text-xl font-medium">
          أو ابدأ الدرس من البداية (الأهداف) ←
        </button>
      </Link>
    </div>
  );
}
"use client";

import Link from 'next/link';

export default function GeneralSummary() {
  const comparisonData = [
    { 
      feature: "مكان الحدوث", 
      icon: "📍", 
      mitosis: "الخلايا الجسدية", 
      meiosis: "الخلايا التناسلية" 
    },
    { 
      feature: "الهدف الأساسي", 
      icon: "🎯", 
      mitosis: "النمو وتعويض التالف", 
      meiosis: "تكوين الأمشاج (التكاثر)" 
    },
    { 
      feature: "عدد الخلايا", 
      icon: "👥", 
      mitosis: "خليتان متطابقتان", 
      meiosis: "أربع خلايا مختلفة" 
    },
    { 
      feature: "الكروموسومات", 
      icon: "🧬", 
      mitosis: "نفس العدد (2n)", 
      meiosis: "نصف العدد (n)" 
    },
  ];

  return (
    <div className="max-w-6xl mx-auto p-8 bg-white min-h-screen text-right" dir="rtl">
      {/* هيدر الصفحة */}
      <header className="mb-16 text-center">
        <h1 className="text-5xl font-black text-gray-900 mt-4">الملخص الشامل والنهائي</h1>
      </header>

      {/* لوحة المقارنة */}
      <div className="grid gap-6">
        {comparisonData.map((item, index) => (
          <div key={index} className="flex flex-col md:flex-row items-center bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow">
            {/* وجه المقارنة */}
            <div className="w-full md:w-1/4 p-6 bg-purple-50 flex flex-col items-center justify-center border-l border-gray-200">
              <span className="text-3xl mb-2">{item.icon}</span>
              <span className="font-black text-purple-900">{item.feature}</span>
            </div>

            {/* الميتوزي */}
            <div className="w-full md:w-2/5 p-8 text-center">
              <span className="block text-[10px] font-bold text-gray-400 mb-2 uppercase">الميتوزي</span>
              <p className="text-xl font-bold text-gray-800">{item.mitosis}</p>
            </div>

            {/* الميوزي */}
            <div className="w-full md:w-2/5 p-8 text-center bg-white/50">
              <span className="block text-[10px] font-bold text-purple-400 mb-2 uppercase">الميوزي</span>
              <p className="text-xl font-bold text-purple-900">{item.meiosis}</p>
            </div>
          </div>
        ))}
      </div>

      {/* نصيحة ختامية */}
      <div className="mt-16 p-8 bg-purple-900 text-white rounded-3xl shadow-xl flex items-center gap-6">
        <div className="text-4xl">💡</div>
        <p className="text-lg font-medium">
           تذكري دائماً: الميتوزي يحافظ على الثبات، بينما الميوزي يصنع التنوع الحيوي بظاهرة العبور!
        </p>
      </div>

      {/* الأزرار النهائية كما طلبتِ */}
      <footer className="mt-20 flex flex-col md:flex-row justify-center gap-6 pt-10 border-t border-gray-100">
        <Link href="/">
          <button className="px-12 py-4 bg-black text-white rounded-2xl font-bold">
            🏠 الرئيسية
          </button>
        </Link>
        
        <Link href="/quiz">
          <button className="px-12 py-4 bg-green-600 text-white rounded-2xl font-bold shadow-lg">
            📝 دخول الاختبار
          </button>
        </Link>
      </footer>
    </div>
  );
}
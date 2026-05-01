import Link from 'next/link';

export default function Telophase2() {
  return (
    <div className="max-w-5xl mx-auto p-12 bg-white min-h-screen text-right" dir="rtl">
      {/* العنوان - بنفسجي موحد */}
      <header className="mb-12">
        <h1 className="text-5xl font-black text-purple-900 mb-4">الطور النهائي الثاني</h1>
        <div className="h-2 w-24 bg-purple-600 rounded-full"></div>
      </header>
      
      {/* شرح حر للمرحلة - محتوى الميوزي الثاني */}
      <section className="mb-16 space-y-6">
        <h2 className="text-2xl font-bold text-purple-700 flex items-center gap-2">
          <span>✨</span> الحصاد النهائي
        </h2>
        <div className="text-xl text-gray-700 leading-relaxed max-w-4xl mr-4">
          <p className="mb-4">
            تتشكل خيوط الكروماتين مرة أخرى، ويتكون غشاء نووي حول الكروموسومات عند كل قطب.
          </p>
          <p>
            بينقسم السيتوبلازم في كل خلية من الخليتين، والنتيجة النهائية هي تكون <span className="font-bold text-purple-800 underline decoration-purple-200 text-2xl">أربع خلايا</span>، كل واحدة فيها نصف عدد الكروموسومات (n).
          </p>
        </div>
      </section>

      {/* الملاحظة الكرتونية والصورة (ترتيب ثابت: ملحوظة يمين - صورة شمال) */}
      <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
        
        {/* كارت الملاحظة الكرتوني - ستايل "المنشور" (Flyer Style) */}
        <div className="flex-1 relative group w-full">
          {/* مسامير ملونة في الأركان */}
          <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full shadow-md z-10 border-2 border-red-700"></div>
          <div className="absolute -bottom-2 -left-2 w-5 h-5 bg-blue-500 rounded-full shadow-md z-10 border-2 border-blue-700"></div>
          
          <div className="relative bg-[#f8fafc] p-10 rounded-sm shadow-2xl border-2 border-gray-100 transform -rotate-1 group-hover:rotate-0 transition-transform duration-300">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-purple-100 text-purple-600 w-12 h-12 rounded-lg flex items-center justify-center text-2xl font-black">
                💡
              </div>
              <h3 className="text-2xl font-black text-purple-900">الخلاصة يا بطل</h3>
            </div>
            
            <p className="text-xl text-gray-700 leading-relaxed font-bold">
              لاحظ أننا بدأنا بخلية واحدة (2n).. 
              <br /><br />
              وانتهينا بـ <span className="text-purple-600 font-black">أربع خلايا (n)</span>. دي الخلايا اللي بنسميها "الأمشاج" (الحيوانات المنوية أو البويضات) اللي بتنقل الصفات الوراثية!
            </p>
            
            {/* خطوط وهمية لتأثير الورق المقطع من الأسفل */}
            <div className="absolute bottom-0 left-0 w-full h-2 bg-white flex gap-1">
               {[...Array(10)].map((_, i) => (
                 <div key={i} className="flex-1 bg-white border-b-2 border-gray-200 rounded-t-full"></div>
               ))}
            </div>
          </div>
        </div>

        {/* الصورة بإطار كرتوني متناسق */}
        <div className="flex-1 w-full text-center">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-purple-50 rounded-full scale-125 -z-10 blur-3xl opacity-60"></div>
            <img 
              src="/images/meiosis4.jpeg" 
              alt="الطور النهائي الثاني" 
              className="w-full max-w-sm mx-auto rounded-3xl border-4 border-purple-900 shadow-xl transition-all hover:scale-105"
            />
          </div>
          <div className="mt-6">
            <span className="text-purple-900 font-black bg-purple-100 px-6 py-2 rounded-full text-sm border-2 border-purple-200">
              تكون 4 خلايا بنوية (n) 🧬
            </span>
          </div>
        </div>
      </div>

      {/* أزرار التنقل - زر إنهاء الدرس */}
      <footer className="mt-20 border-t border-gray-100 pt-10 flex flex-col md:flex-row justify-center gap-6">
  <Link href="/meiosis/summary">
    <button className="bg-purple-600 text-white px-10 py-4 rounded-2xl hover:bg-purple-700 transition-all text-xl font-bold shadow-lg shadow-purple-100">
      📊 عرض الملخص الشامل
    </button>
  </Link>
        
        <Link href="/quiz">
    <button className="bg-green-600 text-white px-10 py-4 rounded-2xl hover:bg-green-700 transition-all text-xl font-bold shadow-lg shadow-green-100">
      📝 ابدأ الاختبار الآن
    </button>
  </Link>
</footer>
    </div>
  );
}
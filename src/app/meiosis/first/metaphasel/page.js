import Link from 'next/link';

export default function Metaphase1() {
  return (
    <div className="max-w-5xl mx-auto p-12 bg-white min-h-screen text-right" dir="rtl">
      {/* العنوان - حر وبسيط */}
      <header className="mb-12">
        <h1 className="text-5xl font-black text-purple-900 mb-4">الطور الاستوائي الأول</h1>
        <div className="h-2 w-24 bg-purple-600 rounded-full"></div>
      </header>
      
      {/* شرح حر للمرحلة */}
      <section className="mb-16 space-y-6">
        <h2 className="text-2xl font-bold text-purple-700 flex items-center gap-2">
          <span>📏</span> ترتيب الكروموسومات
        </h2>
        <div className="text-xl text-gray-700 leading-relaxed max-w-4xl mr-4">
          <p className="mb-4">
            في هذه المرحلة، تترتب أزواج الكروموسومات المتماثلة عند <span className="font-bold text-purple-800 underline decoration-purple-200">خط استواء الخلية</span>.
          </p>
          <p>
            تظهر خيوط المغزل بوضوح وتتصل بالكروموسومات عند منطقة <span className="font-bold">السنترومير</span>، استعداداً لسحبها في الخطوة التالية.
          </p>
        </div>
      </section>

      {/* الملاحظة الكرتونية والصورة (ترتيب ثابت: ملحوظة يمين - صورة شمال) */}
      <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
        
        {/* كارت الملاحظة الكرتوني - ستايل "لوحة المختبر" (Lab Board) */}
        <div className="flex-1 relative w-full group">
          {/* إطار خشبي خارجي */}
          <div className="absolute inset-0 bg-[#8B4513] rounded-xl translate-x-2 translate-y-2 -z-10 shadow-lg"></div>
          
          <div className="relative bg-[#fdf6e3] p-8 rounded-lg border-[6px] border-[#A0522D] shadow-inner">
            <div className="flex items-center gap-4 mb-4">
              {/* أيقونة كرتونية */}
              <div className="bg-green-500 text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-[0_4px_0_0_#059669]">
                💡
              </div>
              <h3 className="text-2xl font-black text-[#5D4037]">سر الطور الاستوائي</h3>
            </div>
            
            <p className="text-xl text-[#5D4037] leading-relaxed font-bold">
              لاحظ الكروموسومات في الصورة.. هل تراها؟ 
              <br /><br />
              إنها تترتب في <span className="text-purple-600 text-2xl decoration-wavy underline">أزواج</span> (أي كروموسومين معاً)، وهذا هو الفرق الأكبر عن الانقسام الميتوزي الذي تترتب فيه فرادى.
            </p>
            
            {/* مسامير تثبيت كرتونية في الأركان */}
            <div className="absolute top-2 left-2 w-3 h-3 bg-gray-400 rounded-full border border-gray-500"></div>
            <div className="absolute top-2 right-2 w-3 h-3 bg-gray-400 rounded-full border border-gray-500"></div>
          </div>
        </div>

        {/* الصورة بإطار كرتوني متناسق */}
        <div className="flex-1 w-full text-center">
          <div className="relative inline-block">
            {/* ظل كرتوني خلفي */}
            <div className="absolute inset-0 bg-purple-100 rounded-3xl translate-x-3 translate-y-3 -z-10 border-2 border-purple-200"></div>
            <img 
              src="/images/meiosis22.png" 
              alt="الطور الاستوائي الأول" 
              className="w-full max-w-sm mx-auto rounded-3xl border-4 border-purple-900 shadow-sm transition-transform hover:-rotate-2 duration-300"
            />
          </div>
          <div className="mt-6">
            <span className="text-purple-900 font-black bg-purple-50 px-4 py-1 rounded-full text-sm border border-purple-100">
              أزواج الكروموسومات عند خط الاستواء 🧬
            </span>
          </div>
        </div>
      </div>

      {/* أزرار التنقل */}
      <footer className="mt-20 border-t border-gray-50 pt-10 flex justify-between items-center">
        <Link href="/meiosis/first/anaphasel">
          <button className="bg-purple-600 text-white px-10 py-4 rounded-2xl hover:bg-purple-700 transition-all text-xl font-bold shadow-lg shadow-purple-100 active:scale-95">
            الطور التالي (الانفصالي) ←
          </button>
        </Link>
        
        <Link href="/meiosis/first/prophasel" className="text-gray-400 hover:text-purple-600 font-medium transition-colors">
          → السابق
        </Link>
      </footer>
    </div>
  );
}
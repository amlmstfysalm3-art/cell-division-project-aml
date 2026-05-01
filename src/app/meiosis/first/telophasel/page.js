import Link from 'next/link';

export default function Telophase1() {
  return (
    <div className="max-w-5xl mx-auto p-12 bg-white min-h-screen text-right" dir="rtl">
      {/* العنوان - بسيط وحر */}
      <header className="mb-12">
        <h1 className="text-5xl font-black text-purple-900 mb-4">الطور النهائي الأول</h1>
        <div className="h-2 w-24 bg-purple-600 rounded-full"></div>
      </header>
      
      {/* شرح حر للمرحلة */}
      <section className="mb-16 space-y-6">
        <h2 className="text-2xl font-bold text-purple-700 flex items-center gap-2">
          <span>🏁</span> نهاية المرحلة الأولى
        </h2>
        <div className="text-xl text-gray-700 leading-relaxed max-w-4xl mr-4">
          <p className="mb-4">
            في هذه المرحلة، يتكون غشاء نووي حول الكروموسومات عند كل قطب من قطبي الخلية، وتختفي خيوط المغزل.
          </p>
          <p>
            ينقسم السيتوبلازم في النهاية لينتج <span className="font-bold text-purple-800 underline decoration-purple-200 text-2xl">خليتان جديدتان</span>، بكل واحدة منهما نصف عدد الكروموسومات (n).
          </p>
        </div>
      </section>

      {/* الملاحظة الكرتونية والصورة (ترتيب ثابت: ملحوظة يمين - صورة شمال) */}
      <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
        
        {/* كارت الملاحظة الكرتوني - ستايل "الشهادة أو البرواز" (Certificate Style) */}
        <div className="flex-1 relative w-full group">
          {/* إطار خارجي مذهب */}
          <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-2xl rotate-2 group-hover:rotate-0 transition-transform duration-500 shadow-xl"></div>
          
          <div className="relative bg-white p-8 rounded-2xl border-4 border-white shadow-inner m-1">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-amber-100 w-12 h-12 rounded-full flex items-center justify-center text-2xl">
                🏆
              </div>
              <h3 className="text-2xl font-black text-amber-800 italic">مبروك.. وصلنا للنصف!</h3>
            </div>
            
            <p className="text-xl text-gray-700 leading-relaxed font-bold">
              الآن أصبح لدينا خليتان، لكن الرحلة لم تنتهِ بعد.
              <br /><br />
              هاتان الخليتان ستدخلان فوراً في <span className="text-indigo-600 font-black">الميوزي الثاني</span> عشان نضاعف عدد الخلايا ونوصل لأربع خلايا في النهاية.
            </p>
            
            {/* طابع مذهب كرتوني */}
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-amber-400 rounded-full border-4 border-white flex items-center justify-center text-white font-bold shadow-lg rotate-12">
              n
            </div>
          </div>
        </div>

        {/* الصورة بإطار كرتوني متناسق */}
        <div className="flex-1 w-full text-center">
          <div className="relative inline-block">
            {/* ظل كرتوني خلفي */}
            <div className="absolute inset-0 bg-purple-100 rounded-3xl translate-x-3 translate-y-3 -z-10"></div>
            <img 
              src="/images/meiosis44.png" 
              alt="الطور النهائي الأول" 
              className="w-full max-w-sm mx-auto rounded-3xl border-4 border-purple-900 shadow-sm transition-transform hover:scale-105"
            />
          </div>
          <div className="mt-6">
            <span className="text-purple-900 font-black bg-purple-50 px-4 py-1 rounded-full text-sm">
              تكون الخليتين الجديدتين (n) 🧬
            </span>
          </div>
        </div>
      </div>

      {/* أزرار التنقل - زر كبير ومميز للانتقال للمرحلة الثانية */}
      <footer className="mt-20 border-t border-gray-100 pt-10 flex flex-col items-center gap-6">
        <Link href="/meiosis/second/prophase2">
          <button className="bg-indigo-600 text-white px-16 py-5 rounded-full hover:bg-indigo-700 transition-all text-2xl font-black shadow-2xl shadow-indigo-200 active:scale-95 animate-bounce-short">
            لنبدا في الميوزي الثاني 🚀
          </button>
        </Link>
        
        <Link href="/meiosis/first/anaphasel" className="text-gray-400 hover:text-purple-600 font-medium transition-colors">
          → العودة للطور الانفصالي
        </Link>
      </footer>
    </div>
  );
}
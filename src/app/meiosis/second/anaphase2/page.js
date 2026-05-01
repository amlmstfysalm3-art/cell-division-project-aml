import Link from 'next/link';

export default function Anaphase2() {
  return (
    <div className="max-w-5xl mx-auto p-12 bg-white min-h-screen text-right" dir="rtl">
      {/* العنوان - بنفسجي موحد */}
      <header className="mb-12">
        <h1 className="text-5xl font-black text-purple-900 mb-4">الطور الانفصالي الثاني</h1>
        <div className="h-2 w-24 bg-purple-600 rounded-full"></div>
      </header>
      
      {/* شرح حر للمرحلة - محتوى الميوزي الثاني */}
      <section className="mb-16 space-y-6">
        <h2 className="text-2xl font-bold text-purple-700 flex items-center gap-2">
          <span>⚡</span> لحظة الانفصال الحقيقي
        </h2>
        <div className="text-xl text-gray-700 leading-relaxed max-w-4xl mr-4">
          <p className="mb-4">
            في هذه المرحلة، ينقسم <span className="font-bold text-purple-800">السنترومير</span> في كل كروموسوم طولياً إلى نصفين.
          </p>
          <p>
            تتقلص خيوط المغزل فتسحب <span className="font-bold">الكروماتيدات</span> (التي تصبح الآن كروموسومات بنوية) نحو قطبي الخلية المتقابلين.
          </p>
        </div>
      </section>

      {/* الملاحظة الكرتونية والصورة (ترتيب ثابت: ملحوظة يمين - صورة شمال) */}
      <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
        
        {/* كارت الملاحظة الكرتوني - ستايل "السبورة الصغيرة" (Chalkboard) */}
        <div className="flex-1 relative group w-full">
          {/* إطار السبورة الخشبي */}
          <div className="absolute inset-0 bg-[#4b2c20] rounded-2xl translate-x-2 translate-y-2 -z-10 shadow-lg"></div>
          
          <div className="relative bg-[#2d3748] p-8 rounded-xl border-4 border-[#795548] shadow-inner">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white/10 w-10 h-10 rounded-lg flex items-center justify-center border border-white/20">
                <span className="text-white text-xl">📝</span>
              </div>
              <h3 className="text-2xl font-black text-white underline decoration-dashed decoration-purple-400">ملحوظة السبورة</h3>
            </div>
            
            <p className="text-xl text-purple-100 leading-relaxed font-bold">
              ركز جداً هنا! 
              <br /><br />
              ده الطور الوحيد في "كل" الانقسام الميوزي اللي بيحصل فيه <span className="text-yellow-300 font-black">انقسام للسنترومير</span>. في الميوزي الأول السنترومير مكنش بينقسم، لكن هنا بينقسم زيه زي الميتوزي بالظبط.
            </p>
            
            {/* قطعة طباشير كرتونية */}
            <div className="absolute bottom-4 left-4 w-8 h-3 bg-white/90 rounded-sm rotate-12 shadow-sm"></div>
          </div>
        </div>

        {/* الصورة بإطار كرتوني متناسق */}
        <div className="flex-1 w-full text-center">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-purple-50 rounded-3xl translate-x-3 translate-y-3 -z-10"></div>
            <img 
              src="/images/meiosis3.jpeg" 
              alt="الطور الانفصالي الثاني" 
              className="w-full max-w-sm mx-auto rounded-3xl border-4 border-purple-900 shadow-sm transition-transform hover:scale-105 duration-300"
            />
          </div>
          <div className="mt-6">
            <span className="text-purple-900 font-black bg-purple-100 px-4 py-1 rounded-full text-sm">
              انفصال الكروماتيدات نحو الأقطاب 🧬
            </span>
          </div>
        </div>
      </div>

      {/* أزرار التنقل */}
      <footer className="mt-20 border-t border-gray-100 pt-10 flex justify-between items-center">
        <Link href="/meiosis/second/telophase2">
          <button className="bg-purple-600 text-white px-10 py-4 rounded-2xl hover:bg-purple-700 transition-all text-xl font-bold shadow-lg shadow-purple-100 active:scale-95">
            الطور التالي (النهائي 2) ←
          </button>
        </Link>
        
        <Link href="/meiosis/second/metaphase2" className="text-gray-400 hover:text-purple-600 font-medium transition-colors">
          → السابق
        </Link>
      </footer>
    </div>
  );
}
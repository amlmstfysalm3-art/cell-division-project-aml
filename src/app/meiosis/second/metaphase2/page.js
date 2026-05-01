import Link from 'next/link';

export default function Metaphase2() {
  return (
    <div className="max-w-5xl mx-auto p-12 bg-white min-h-screen text-right" dir="rtl">
      {/* العنوان - بنفسجي موحد */}
      <header className="mb-12">
        <h1 className="text-5xl font-black text-purple-900 mb-4">الطور الاستوائي الثاني</h1>
        <div className="h-2 w-24 bg-purple-600 rounded-full"></div>
      </header>
      
      {/* شرح حر للمرحلة - محتوى الميوزي الثاني */}
      <section className="mb-16 space-y-6">
        <h2 className="text-2xl font-bold text-purple-700 flex items-center gap-2">
          <span>📏</span> ترتيب الصفوف
        </h2>
        <div className="text-xl text-gray-700 leading-relaxed max-w-4xl mr-4">
          <p className="mb-4">
            تترتب الكروموسومات في هذه المرحلة عند خط استواء الخلية.
          </p>
          <p>
            تتصل خيوط المغزل بالكروموسومات من منطقة <span className="font-bold text-purple-800">السنترومير</span>، استعداداً لفصل الكروماتيدات عن بعضها في الخطوة القادمة.
          </p>
        </div>
      </section>

      {/* الملاحظة الكرتونية والصورة (ترتيب ثابت: ملحوظة يمين - صورة شمال) */}
      <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
        
        {/* كارت الملاحظة الكرتوني - ستايل "المغناطيس" (Magnet Note) */}
        <div className="flex-1 relative group w-full">
          {/* مغناطيس أحمر كرتوني */}
          <div className="absolute -top-4 right-1/2 translate-x-1/2 w-10 h-10 bg-red-600 rounded-lg shadow-md z-10 border-b-4 border-red-800 flex items-center justify-center text-white font-bold">
            U
          </div>
          
          <div className="relative bg-white p-8 rounded-xl border-2 border-gray-200 shadow-[5px_5px_0px_0px_rgba(229,231,235,1)] transform -rotate-1 group-hover:rotate-0 transition-transform duration-300">
            <div className="flex items-center gap-3 mb-4 mt-2">
              <span className="text-3xl">🎯</span>
              <h3 className="text-2xl font-black text-purple-900">نقطة تركيز!</h3>
            </div>
            
            <p className="text-xl text-gray-700 leading-relaxed font-bold">
              بص كويس على الفرق: 
              <br /><br />
              في الاستوائي الثاني، الكروموسومات بتقف <span className="text-purple-600 text-2xl italic">فوق بعضها</span> (صف واحد)، مش أزواج زي الاستوائي الأول. الشكل ده هو اللي بيخليها تشبه "الانقسام الميتوزي" جداً.
            </p>
          </div>
        </div>

        {/* الصورة بإطار كرتوني متناسق */}
        <div className="flex-1 w-full text-center">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-purple-50 rounded-3xl translate-x-3 translate-y-3 -z-10"></div>
            <img 
              src="/images/meiosis2.jpeg" 
              alt="الطور الاستوائي الثاني" 
              className="w-full max-w-sm mx-auto rounded-3xl border-4 border-purple-900 shadow-sm"
            />
          </div>
          <div className="mt-6">
            <span className="text-purple-900 font-black bg-purple-100 px-4 py-1 rounded-full text-sm">
              اصطفاف الكروموسومات (صف واحد) 🧬
            </span>
          </div>
        </div>
      </div>

      {/* أزرار التنقل */}
      <footer className="mt-20 border-t border-gray-100 pt-10 flex justify-between items-center">
        <Link href="/meiosis/second/anaphase2">
          <button className="bg-purple-600 text-white px-10 py-4 rounded-2xl hover:bg-purple-700 transition-all text-xl font-bold shadow-lg shadow-purple-100">
            الطور التالي (الانفصالي 2) ←
          </button>
        </Link>
        
        <Link href="/meiosis/second/prophase2" className="text-gray-400 hover:text-purple-600 font-medium transition-colors">
          → السابق
        </Link>
      </footer>
    </div>
  );
}
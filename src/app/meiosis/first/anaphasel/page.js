import Link from 'next/link';

export default function Anaphase1() {
  return (
    <div className="max-w-5xl mx-auto p-12 bg-white min-h-screen text-right" dir="rtl">
      {/* العنوان - بسيط وحر */}
      <header className="mb-12">
        <h1 className="text-5xl font-black text-purple-900 mb-4">الطور الانفصالي الأول</h1>
        <div className="h-2 w-24 bg-purple-600 rounded-full"></div>
      </header>
      
      {/* شرح حر للمرحلة */}
      <section className="mb-16 space-y-6">
        <h2 className="text-2xl font-bold text-purple-700 flex items-center gap-2">
          <span>🏹</span> رحلة الابتعاد
        </h2>
        <div className="text-xl text-gray-700 leading-relaxed max-w-4xl mr-4">
          <p className="mb-4">
            تتقلص خيوط المغزل فجأة، فتقوم بسحب الكروموسومات المتماثلة بعيداً عن بعضها البعض.
          </p>
          <p>
            تتجه الكروموسومات نحو أقطاب الخلية، وبكدة يصبح عند كل قطب <span className="font-bold text-purple-800 underline decoration-purple-200">نصف عدد الكروموسومات</span> (n).
          </p>
        </div>
      </section>

      {/* الملاحظة الكرتونية والصورة (ترتيب ثابت: ملحوظة يمين - صورة شمال) */}
      <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
        
        {/* كارت الملاحظة الكرتوني - ستايل "النوتة اللاصقة" (Sticky Note) */}
        <div className="flex-1 relative w-full group">
          {/* مشبك الورق الكرتوني */}
          <div className="absolute -top-6 right-8 w-10 h-16 bg-gray-200 rounded-lg -rotate-12 border-2 border-gray-300 -z-10 shadow-sm"></div>
          
          <div className="relative bg-[#fef9c3] p-10 rounded-sm shadow-xl border-b-[15px] border-[#fef08a] transform rotate-1 group-hover:rotate-0 transition-transform duration-300">
            {/* دبوس تثبيت دائري */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-red-500 rounded-full shadow-inner"></div>
            
            <div className="flex items-center gap-3 mb-4 mt-2">
              <span className="text-3xl">📍</span>
              <h3 className="text-2xl font-black text-yellow-900 underline decoration-red-200">معلومة ذهبية!</h3>
            </div>
            
            <p className="text-xl text-yellow-900 leading-relaxed font-bold">
              في الطور ده، الكروموسوم بينفصل "كامل" عن الكروموسوم اللي قدامه. 
              <br /><br />
              <span className="text-red-600 underline">السنترومير لا ينقسم</span> في الميوزي الأول، الكروموسوم بيروح لقطب الخلية وهو لسه عبارة عن اتنين كروماتيد.
            </p>
          </div>
        </div>

        {/* الصورة بإطار كرتوني متناسق */}
        <div className="flex-1 w-full text-center">
          <div className="relative inline-block">
            {/* هالة خلفية هادية */}
            <div className="absolute inset-0 bg-blue-50 rounded-full scale-125 -z-10 blur-2xl opacity-40"></div>
            <img 
              src="/images/meiosis33.png" 
              alt="الطور الانفصالي الأول" 
              className="w-full max-w-sm mx-auto rounded-3xl border-4 border-purple-900 shadow-2xl transition-transform hover:scale-105"
            />
          </div>
          <div className="mt-6">
            <span className="text-purple-900 font-black bg-purple-50 px-6 py-2 rounded-full text-sm border-2 border-purple-100">
              انفصال الكروموسومات نحو الأقطاب 🧬
            </span>
          </div>
        </div>
      </div>

      {/* أزرار التنقل */}
      <footer className="mt-20 border-t border-gray-50 pt-10 flex justify-between items-center">
        <Link href="/meiosis/first/telophasel">
          <button className="bg-purple-600 text-white px-10 py-4 rounded-2xl hover:bg-purple-700 transition-all text-xl font-bold shadow-lg shadow-purple-100 active:scale-95">
            الطور التالي (النهائي) ←
          </button>
        </Link>
        
        <Link href="/meiosis/first/metaphasel" className="text-gray-400 hover:text-purple-600 font-medium transition-colors">
          → السابق
        </Link>
      </footer>
    </div>
  );
}
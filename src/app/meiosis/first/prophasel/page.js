import Link from 'next/link';

export default function Prophase1() {
  return (
    <div className="max-w-5xl mx-auto p-12 bg-white min-h-screen text-right" dir="rtl">
      {/* العنوان - تصميم حر وبسيط */}
      <header className="mb-12">
        <h1 className="text-5xl font-black text-purple-900 mb-4">الطور التمهيدي الأول</h1>
        <div className="h-2 w-24 bg-purple-600 rounded-full"></div>
      </header>
      
      {/* شرح حر بدون كروت - بأسلوب صفحة التعريف */}
      <section className="mb-16 space-y-6">
        <h2 className="text-2xl font-bold text-purple-700 flex items-center gap-2">
          <span>🔬</span> ماذا يحدث في هذه المرحلة؟
        </h2>
        <div className="text-xl text-gray-700 leading-relaxed max-w-4xl mr-4">
          <p className="mb-4">
            تبدأ الشبكة الكروماتينية في التكثف لتظهر في شكل أزواج متماثلة من الكروموسومات. 
          </p>
          <p>
            تتقارب هذه الأزواج من بعضها البعض لتشكل ما يعرف بـ 
            <span className="font-bold text-purple-800 mx-1 underline decoration-purple-200 decoration-4">"المجموعة الرباعية"</span> 
            والتي تتكون من 4 كروماتيدات.
          </p>
        </div>
      </section>

      {/* الجزء الكرتوني: الملاحظة والصورة جنب بعض */}
      <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
        
        {/* كارت الملاحظة الكرتوني (فقاعة كلام) */}
        <div className="flex-1 relative group w-full">
          {/* شكل كرتوني خلفي (الظل الملون) */}
          <div className="absolute inset-0 bg-amber-400 rounded-[2rem] rotate-3 group-hover:rotate-0 transition-transform duration-300"></div>
          
          <div className="relative bg-white p-8 rounded-[2rem] border-4 border-purple-900 shadow-[8px_8px_0px_0px_rgba(88,28,135,1)]">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-amber-100 w-12 h-12 rounded-full flex items-center justify-center text-2xl border-2 border-amber-400">
                🤔
              </div>
              <h3 className="text-2xl font-black text-purple-900">هل تعلم؟</h3>
            </div>
            
            <p className="text-xl text-gray-700 leading-relaxed font-bold">
              <span className="text-purple-600">ظاهرة العبور</span> هي اللي بتخليك مختلف عن إخواتك! 
              <br /><br />
              بيحصل فيها تبادل "للمعلومات الوراثية" بين الكروموسومات، زي ما نكون بنبدأ نخلط كروت اللعبة عشان نطلع نتيجة جديدة كل مرة.
            </p>

            {/* ذيل الفقاعة الكرتونية */}
            <div className="absolute -bottom-4 right-12 w-8 h-8 bg-white border-b-4 border-l-4 border-purple-900 rotate-[-45deg]"></div>
          </div>
        </div>

        {/* الصورة بإطار كرتوني متناسق */}
        <div className="flex-1 w-full text-center">
          <div className="relative inline-block">
            {/* ظل ملون خلف الصورة */}
            <div className="absolute inset-0 bg-purple-200 rounded-3xl translate-x-3 translate-y-3 -z-10"></div>
            <img 
              src="/images/meiosis11.png" 
              alt="ظاهرة العبور الوراثي" 
              className="w-full max-w-sm mx-auto rounded-3xl border-4 border-purple-900 shadow-sm transition-transform hover:scale-105 duration-300"
            />
          </div>
          <div className="mt-6">
            <span className="text-purple-900 font-black bg-purple-100 px-4 py-1 rounded-full text-sm">
              رسم توضيحي للعبور الوراثي 🧬
            </span>
          </div>
        </div>
      </div>

      {/* أزرار التنقل - تصميم نهائي نظيف */}
      <footer className="mt-20 border-t border-gray-100 pt-10 flex justify-between items-center">
        <Link href="/meiosis/first/metaphasel">
          <button className="bg-purple-600 text-white px-10 py-4 rounded-2xl hover:bg-purple-700 transition-all text-xl font-bold shadow-lg shadow-purple-100 active:scale-95">
            الطور التالي (الاستوائي) ←
          </button>
        </Link>
        
        <Link href="/meiosis" className="text-gray-400 hover:text-purple-600 font-medium transition-colors">
          العودة للخريطة
        </Link>
      </footer>
    </div>
  );
}
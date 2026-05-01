import Link from 'next/link';

export default function Prophase2() {
  return (
    <div className="max-w-5xl mx-auto p-12 bg-white min-h-screen text-right" dir="rtl">
      {/* العنوان - رجعنا للبنفسجي الموحد */}
      <header className="mb-12">
        <h1 className="text-5xl font-black text-purple-900 mb-4">الطور التمهيدي الثاني</h1>
        <div className="h-2 w-24 bg-purple-600 rounded-full"></div>
      </header>
      
      {/* شرح حر للمرحلة - المحتوى العلمي للميوزي الثاني */}
      <section className="mb-16 space-y-6">
        <h2 className="text-2xl font-bold text-purple-700 flex items-center gap-2">
          <span>🔄</span> عودة النشاط
        </h2>
        <div className="text-xl text-gray-700 leading-relaxed max-w-4xl mr-4">
          <p className="mb-4">
            بعد نهاية الميوزي الأول، تبدأ الخلايا الناتجة فوراً في الاستعداد للانقسام مرة ثانية.
          </p>
          <p>
            في هذا الطور، تظهر خيوط المغزل من جديد وتختفي الأغشية النووية، وتظل الكروموسومات مكونة من <span className="font-bold text-purple-800 underline">كروماتيدين متصلين</span> استعداداً للانفصال.
          </p>
        </div>
      </section>

      {/* الملاحظة الكرتونية والصورة (ترتيب ثابت: ملحوظة يمين - صورة شمال) */}
      <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
        
        {/* كارت الملاحظة الكرتوني - ستايل "جهاز الإرسال/الراديو" */}
        <div className="flex-1 relative w-full group">
          {/* إنتيل الراديو */}
          <div className="absolute -top-8 right-16 w-1.5 h-10 bg-gray-400 rounded-full"></div>
          <div className="absolute -top-2 right-15 w-4 h-4 bg-red-500 rounded-full shadow-sm"></div>
          
          <div className="relative bg-purple-50 p-8 rounded-[2.5rem] border-4 border-purple-900 shadow-[0_10px_0_0_rgba(88,28,135,1)]">
            <div className="flex items-center gap-4 mb-4 border-b-2 border-purple-100 pb-3">
              <div className="bg-purple-900 text-white w-10 h-10 rounded-full flex items-center justify-center animate-pulse">
                📡
              </div>
              <h3 className="text-2xl font-black text-purple-900">إشارة هامة!</h3>
            </div>
            
            <p className="text-xl text-purple-900 leading-relaxed font-bold">
              الميوزي الثاني بيبدأ <span className="text-red-600">بدون مرحلة بينية</span>. 
              <br /><br />
              يعني الخلية مش بتضاعف الـ DNA تاني زي ما عملت في الأول، هي بتدخل باللي معاها وتكمل شغل على طول!
            </p>
            
            {/* أزرار الراديو الكرتونية */}
            <div className="flex gap-2 mt-4">
              <div className="w-4 h-4 bg-purple-300 rounded-full"></div>
              <div className="w-8 h-4 bg-purple-200 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* الصورة بإطار كرتوني متناسق */}
        <div className="flex-1 w-full text-center">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-purple-50 rounded-3xl translate-x-3 translate-y-3 -z-10"></div>
            <img 
              src="/images/meiosis1.jpeg" 
              alt="الطور التمهيدي الثاني" 
              className="w-full max-w-sm mx-auto rounded-3xl border-4 border-purple-900 shadow-sm transition-transform hover:rotate-1 duration-300"
            />
          </div>
          <div className="mt-6">
            <span className="text-purple-900 font-black bg-purple-100 px-4 py-1 rounded-full text-sm">
              تجهز الخلايا للانقسام الثاني 🧬
            </span>
          </div>
        </div>
      </div>

      {/* أزرار التنقل */}
      <footer className="mt-20 border-t border-gray-100 pt-10 flex justify-between items-center">
        <Link href="/meiosis/second/metaphase2">
          <button className="bg-purple-600 text-white px-10 py-4 rounded-2xl hover:bg-purple-700 transition-all text-xl font-bold shadow-lg shadow-purple-100 active:scale-95">
            الطور التالي (الاستوائي 2) ←
          </button>
        </Link>
        
        <Link href="/meiosis/first/telophasel" className="text-gray-400 hover:text-purple-600 font-medium transition-colors">
          → العودة للطور النهائي 1
        </Link>
      </footer>
    </div>
  );
}
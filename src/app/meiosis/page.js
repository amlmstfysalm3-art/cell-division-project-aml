import Link from 'next/link';

export default function MeiosisStart() {
  return (
    <div className="max-w-4xl mx-auto p-12 bg-white min-h-screen text-right" dir="rtl">
      <header className="mb-12">
        <h1 className="text-5xl font-black text-purple-900 mb-4">ثانيا:الانقسام الميوزي</h1>
        <div className="h-2 w-32 bg-purple-600 rounded-full"></div>
      </header>

      <section className="mb-16">
        <h2 className="text-2xl font-bold text-purple-700 mb-4 flex items-center gap-2">
          <span>🧬</span> لماذا يسمى بالانقسام الاختزالي؟
        </h2>
        <p className="text-xl text-gray-700 leading-relaxed max-w-3xl">
          لأنه يختزل عدد الكروموسومات في الخلية الناتجة إلى <span className="font-bold text-purple-600 underline">النصف (n)</span>. 
        </p>
      </section>

      <section>
        <h3 className="text-xl font-bold text-gray-500 mb-8 mr-2">نقاط الانقسام الميوزي:</h3>
        <div className="space-y-0">
          {/* رابط المرحلة الأولى */}
          <Link href="/meiosis/first/prophasel" className="group block">
            <div className="flex items-center gap-6 p-6 transition-all duration-300 group-hover:bg-purple-50 rounded-2xl">
              <div className="w-16 h-16 rounded-2xl bg-purple-600 text-white flex items-center justify-center text-2xl font-black shadow-lg">01</div>
              <div>
                <h4 className="text-2xl font-bold text-gray-800 group-hover:text-purple-700">الميوزي الأول</h4>
                <p className="text-gray-500">بداية الرحلة، حيث تحدث ظاهرة العبور الوراثي.</p>
              </div>
              <div className="mr-auto opacity-0 group-hover:opacity-100 transition-opacity text-purple-600 font-bold text-2xl">←</div>
            </div>
          </Link>

          <div className="mr-14 h-10 w-1 border-r-2 border-dashed border-purple-200"></div>

          {/* رابط المرحلة الثانية */}
          <Link href="/meiosis/second/prophase2" className="group block">
            <div className="flex items-center gap-6 p-6 transition-all duration-300 group-hover:bg-indigo-50 rounded-2xl">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500 text-white flex items-center justify-center text-2xl font-black shadow-lg">02</div>
              <div>
                <h4 className="text-2xl font-bold text-gray-800 group-hover:text-indigo-700">الميوزي الثاني</h4>
                <p className="text-gray-500">المرحلة النهائية لمضاعفة عدد الخلايا الناتجة.</p>
              </div>
              <div className="mr-auto opacity-0 group-hover:opacity-100 transition-opacity text-indigo-600 font-bold text-2xl">←</div>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}
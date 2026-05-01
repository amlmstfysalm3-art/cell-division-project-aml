import Link from 'next/link';

export default function ObjectivesPage() {
  return (
    <div className="max-w-3xl mx-auto p-12 bg-white min-h-screen text-right" dir="rtl">
      
      {/* 🖼️ هنا بنحط الصورة في أعلى صفحة الأهداف */}
      <div className="w-full mb-10 overflow-hidden flex items-center justify-center">
        <img 
          src="/images/second.png" // 👈 غيري objectives-top.jpg لاسم صورتك اللي حطيتيها في مجلد images
          alt="أهداف درس الانقسام الخلوي"
          className="w-full h-auto max-h-80 object-cover rounded-2xl shadow-md border border-gray-100"
        />
      </div>

      {/* عنوان الصفحة */}
      <h2 className="text-3xl font-bold text-blue-900 mb-10 border-b-2 pb-4 inline-block">
        أهداف الدرس
      </h2>
      
      <div className="space-y-10">
        {/* قسم الهدف العام */}
        <section>
          <h3 className="text-2xl font-semibold text-blue-700 mb-4">الهدف العام:</h3>
          <p className="text-xl text-gray-800 leading-relaxed pr-4">
            التعرف على أهمية الانقسام الخلوي للكائنات الحية.
          </p>
        </section>

        {/* قسم الأهداف الإجرائية */}
        <section>
          <h3 className="text-2xl font-semibold text-blue-700 mb-4">بعد دراسة المحتوى يجب أن يكون الطالب قادراً على أن:</h3>
          <ul className="list-disc list-inside space-y-4 text-xl text-gray-800 pr-4">
            <li>يتعرف على أنواع الخلايا الجسدية.[cite: 1]</li>
            <li>يعرف الطالب بمفهوم الانقسام الخلوي وأهميته في نمو الكائنات الحية.[cite: 1]</li>
            <li>يذكر التركيب العام للكروموسوم.[cite: 1]</li>
            <li>يذكر التركيب الكيميائي للكروموسوم (DNA وبروتين).[cite: 1]</li>
          </ul>
        </section>
      </div>

      {/* أزرار التنقل */}
      <div className="mt-16 flex justify-between items-center border-t pt-8">
        <Link href="/mitosis">
          <button className="bg-blue-600 text-white px-10 py-2 rounded-md hover:bg-blue-700 transition shadow-md text-lg font-medium">
            الانتقال إلى شرح الدرس
          </button>
        </Link>
        
        <Link href="/">
          <button className="text-gray-500 hover:text-blue-600 transition text-lg">
            رجوع للرئيسية
          </button>
        </Link>
      </div>
    </div>
  );
}
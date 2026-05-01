import Link from 'next/link';

export default function MitosisPage() {
  return (
    <div className="max-w-4xl mx-auto p-10 bg-white min-h-screen text-right" dir="rtl">
      
      {/* عنوان الدرس */}
      <h1 className="text-4xl font-bold text-blue-800 mb-8 border-b-4 border-blue-100 pb-4">
        أولاً: الانقسام الميتوزي
      </h1>

      {/* قسم التعريف */}
      <section className="mb-12 bg-blue-50 p-6 rounded-2xl">
        <h2 className="text-2xl font-bold text-blue-700 mb-4">ما هو الانقسام الميتوزي؟</h2>
        <p className="text-xl text-gray-800 leading-relaxed">
          ينتشر الانقسام الميتوزي في تكاثر الخلايا الجسمية مثل خلايا العظام والجلد والأنسجة، وزيادة عددها في جسم الكائن الحي. 
          وهو عبارة عن سلسلة متواصلة حيث تعطي الخلية المنقسمة خليتين بكل منها (2ن) من الصبغيات، ولها نفس المعلومات الوراثية للخلية الأم.
        </p>
      </section>

      {/* قسم الكروموسوم */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-blue-700 mb-6">تركيب الكروموسوم:</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <ul className="list-disc list-inside space-y-4 text-xl text-gray-800">
              <li>يتكون من خيطين متصلين معاً عند <strong>السنترومير</strong>.</li>
              <li>يسمى كل خيط من هذين الخيطين بـ <strong>الكروماتيد</strong>.</li>
              <li>يتركب كيميائياً من حمض نووي (DNA) وبروتين.</li>
              <li>الحمض النووي هو الذي يحمل المعلومات الوراثية.</li>
            </ul>
          </div>
          
          <div className="border-2 border-gray-200 rounded-xl p-2 shadow-sm">
            <img 
              src="/images/chromosome.png" 
              alt="تركيب الكروموسوم" 
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* أزرار التنقل (تم تصحيح التكرار هنا) */}
      <div className="mt-16 flex justify-between border-t pt-8">
  <Link href="/mitosis/pre-mitosis">
  <button className="bg-blue-600 text-white px-10 py-3 rounded-lg hover:bg-blue-700 transition shadow-md text-xl font-bold">
    ابدأ شرح أطوار الدرس ←
  </button>
</Link>
        
        <Link href="/objectives">
          <button className="text-gray-500 hover:text-blue-600 transition text-lg pt-3">
            رجوع للأهداف
          </button>
        </Link>
      </div>
    </div>
  );
}
import Link from 'next/link';

export default function PreMitosisPage() {
  return (
    <div className="max-w-4xl mx-auto p-10 bg-white min-h-screen text-right" dir="rtl">
      {/* عنوان الطور بنفس ستايل التمهيدي */}
      <h2 className="text-3xl font-bold text-blue-700 mb-6 border-b-2 pb-2 italic">الطور البيني (Interphase)</h2>
      
      <div className="space-y-8">
        {/* نفس البوكس الأزرق اللي في باقي الصفحات */}
        <div className="bg-blue-50 p-6 rounded-xl border-r-8 border-blue-500 text-xl text-gray-800 leading-relaxed shadow-sm">
          <p className="font-bold mb-4 underline text-blue-800">تمر الخلية بهذا الطور قبل البدء في عملية الانقسام الميتوزي لتهيئة نفسها من خلال:</p>
          <ul className="list-disc list-inside space-y-4">
            <li>القيام ببعض العمليات الحيوية اللازمة للانقسام.</li>
            <li><strong>مضاعفة المادة الوراثية</strong> (الكروموسومات).</li>
          </ul>
        </div>

        {/* مكان الصورة بنفس تنسيق الأطوار التمهيدي والاستوائي */}
        <div className="flex justify-center">
          <div className="w-full max-w-md border-4 border-gray-100 rounded-2xl overflow-hidden shadow-lg">
            <img 
              src="/images/image1.png" 
              alt="الطور البيني" 
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>

      {/* أزرار التنقل */}
      <div className="mt-16 flex justify-between border-t pt-8">
        <Link href="/mitosis/prophase">
          <button className="bg-blue-600 text-white px-10 py-3 rounded-lg hover:bg-blue-700 transition shadow-md text-xl font-bold">
            التالي: الطور التمهيدي ←
          </button>
        </Link>
        <Link href="/mitosis">
          <button className="text-gray-500 hover:underline text-lg font-bold">العودة للتعريف</button>
        </Link>
      </div>
    </div>
  );
}
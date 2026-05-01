import Link from 'next/link';

export default function ProphasePage() {
  return (
    <div className="max-w-4xl mx-auto p-10 bg-white min-h-screen text-right" dir="rtl">
      <h2 className="text-3xl font-bold text-blue-700 mb-6 border-b-2 pb-2 italic">1- الطور التمهيدي (Prophase)</h2>
      
      <div className="space-y-8">
        <div className="bg-blue-50 p-6 rounded-xl border-r-8 border-blue-500 text-xl text-gray-800 leading-relaxed shadow-sm">
          <p className="font-bold mb-4 underline">تحدث في هذا الطور التغيرات الآتية:</p>
          <ul className="list-disc list-inside space-y-3">
            <li>تتكاثف الشبكة الكروماتينية لتظهر في شكل خيوط طويلة رفيعة مزدوجة (الكروموسومات).</li>
            <li>تتكون خيوط السيتوبلازم (خيوط المغزل) وتتصل بالكروموسومات عند السنترومير.</li>
            <li>في نهاية هذا الطور، تختفي النوية والغشاء النووي.</li>
          </ul>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-md border-4 border-gray-100 rounded-2xl overflow-hidden shadow-lg">
           


            <img src="/images/image2.png" alt="الطور التمهيدي" className="w-full h-auto" />
          </div>
        </div>
      </div>

      <div className="mt-16 flex justify-between border-t pt-8">
        <Link href="/mitosis/metaphase">
          <button className="bg-blue-600 text-white px-10 py-3 rounded-lg hover:bg-blue-700 transition shadow-md text-xl font-bold">
            التالي: الطور الاستوائي ←
          </button>
        </Link>
        <Link href="/mitosis/pre-mitosis">
          <button className="text-gray-500 hover:underline text-lg font-bold italic">العودة للطور البيني</button>
        </Link>
      </div>
    </div>
  );
}
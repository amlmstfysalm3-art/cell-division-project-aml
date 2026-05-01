import Link from 'next/link';

export default function MetaphasePage() {
  return (
    <div className="max-w-4xl mx-auto p-10 bg-white min-h-screen text-right" dir="rtl">
      <h2 className="text-3xl font-bold text-blue-700 mb-6 border-b-2 pb-2 italic">2- الطور الاستوائي (Metaphase)</h2>
      
      <div className="space-y-8">
        <div className="bg-blue-50 p-6 rounded-xl border-r-8 border-blue-500 text-xl text-gray-800 shadow-sm leading-relaxed">
          <p className="font-bold mb-4 underline">في هذا الطور تترتب الكروموسومات:</p>
          <ul className="list-disc list-inside space-y-4">
            <li>تترتب الكروموسومات عند **خط استواء الخلية**.</li>
            <li>تتصل خيوط المغزل بالكروموسومات عند نقطة السنترومير.</li>
          </ul>
        </div>

        <div className="flex justify-center">
          <div className="w-full max-w-md border-4 border-gray-100 rounded-2xl overflow-hidden shadow-lg">
             


            <img src="/images/image3.png" alt="الطور الاستوائي" className="w-full h-auto" />
          </div>
        </div>
      </div>

      <div className="mt-16 flex justify-between border-t pt-8">
        <Link href="/mitosis/anaphase">
          <button className="bg-blue-600 text-white px-10 py-3 rounded-lg hover:bg-blue-700 transition shadow-md text-xl font-bold">
            التالي: الطور الانفصالي ←
          </button>
        </Link>
        <Link href="/mitosis/prophase">
          <button className="text-gray-500 hover:underline text-lg font-bold italic">العودة للطور التمهيدي</button>
        </Link>
      </div>
    </div>
  );
}
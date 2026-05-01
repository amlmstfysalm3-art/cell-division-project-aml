import Link from 'next/link';

export default function AnaphasePage() {
  return (
    <div className="max-w-4xl mx-auto p-10 bg-white min-h-screen text-right" dir="rtl">
      {/* عنوان الطور */}
      <h2 className="text-3xl font-bold text-blue-700 mb-6 border-b-2 pb-2 italic">3- الطور الانفصالي (Anaphase)</h2>
      
      <div className="space-y-8">
        {/* شرح الطور الانفصالي */}
        <div className="bg-blue-50 p-6 rounded-xl border-r-8 border-blue-500 text-xl text-gray-800 leading-relaxed shadow-sm">
          <p className="font-bold mb-4 underline text-blue-800">في هذا الطور تحدث الانقسامات التالية:</p>
          <ul className="list-disc list-inside space-y-4">
            <li>ينقسم **السنترومير** في كل كروموسوم طولياً إلى نصفين، فيبتعد الكروماتيدان عن بعضهما.</li>
            <li>تنكمش خيوط المغزل، فتسحب معها الكروماتيدات نحو قطبي الخلية.</li>
            <li>تتكون عند كل قطب من قطبي الخلية مجموعة متماثلة من الكروموسومات أحادية الكروماتيد.</li>
          </ul>
        </div>

        {/* صورة الطور الانفصالي */}
        <div className="flex justify-center">
          <div className="w-full max-w-md border-4 border-gray-100 rounded-2xl overflow-hidden shadow-lg">
            <img 
              src="/images/image4.png" 
              alt="الطور الانفصالي" 
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>

      {/* أزرار التنقل */}
      <div className="mt-16 flex justify-between border-t pt-8">
        <Link href="/mitosis/telophase">
          <button className="bg-blue-600 text-white px-10 py-3 rounded-lg hover:bg-blue-700 transition shadow-md text-xl font-bold">
            التالي: الطور النهائي ←
          </button>
        </Link>
        <Link href="/mitosis/metaphase">
          <button className="text-gray-500 hover:underline text-lg font-bold italic">العودة للطور الاستوائي</button>
        </Link>
      </div>
    </div>
  );
}
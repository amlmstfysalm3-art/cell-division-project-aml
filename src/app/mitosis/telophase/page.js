import Link from 'next/link';

export default function TelophasePage() {
  return (
    <div className="max-w-4xl mx-auto p-10 bg-white min-h-screen text-right" dir="rtl">
      {/* عنوان الطور النهائي */}
      <h2 className="text-3xl font-bold text-blue-700 mb-6 border-b-2 pb-2 italic">4- الطور النهائي (Telophase)</h2>
      
      <div className="space-y-8">
        {/* شرح الطور النهائي */}
        <div className="bg-blue-50 p-6 rounded-xl border-r-8 border-blue-500 text-xl text-gray-800 leading-relaxed shadow-sm">
          <p className="font-bold mb-4 underline text-blue-800">تحدث في هذا الطور تغيرات عكس (الطور التمهيدي):</p>
          <ul className="list-disc list-inside space-y-4">
            <li>تختفي خيوط المغزل تماماً.</li>
            <li>يتكون عند كل قطب من قطبي الخلية **نوية** و **غشاء نووي** يحيط بالكروموسومات.</li>
            <li>تتحول الكروموسومات إلى خيوط رفيعة (الشبكة الكروماتينية).</li>
            <li>في نهاية الطور، تنقسم الخلية إلى خليتين متطابقتين، بكل منهما نفس عدد كروموسومات الخلية الأم (2ن).</li>
          </ul>
        </div>

        {/* صورة الطور النهائي */}
        <div className="flex justify-center">
          <div className="w-full max-w-md border-4 border-gray-100 rounded-2xl overflow-hidden shadow-lg">
            <img 
              src="/images/image5.png" 
              alt="الطور النهائي" 
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>

      {/* أزرار التنقل النهائية */}
      {/* أزرار التنقل المعدلة */}
<div className="mt-16 flex justify-between border-t pt-8">
  <Link href="/meiosis"> 
    <button className="bg-purple-600 text-white px-10 py-3 rounded-lg hover:bg-purple-700 transition shadow-md text-xl font-bold">
      الانتقال إلى: ثانياً الانقسام الميوزي ←
    </button>
  </Link>
  <Link href="/mitosis/anaphase">
    <button className="text-gray-500 hover:underline text-lg font-bold italic">العودة للطور الانفصالي</button>
  </Link>
</div>
    </div>
  );
}
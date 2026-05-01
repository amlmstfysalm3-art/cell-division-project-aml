"use client";

import Link from 'next/link';

export default function QuizMainPage() {
  const quizLinks = [
    { id: 'firstquiz', title: 'الاختبار الأول: المفاهيم والأساسيات', color: 'hover:border-blue-400 hover:bg-blue-50' },
    { id: 'secondquiz', title: 'الاختبار الثاني: أطوار الانقسام الميتوزي', color: 'hover:border-blue-400 hover:bg-blue-50' },
    { id: 'thirdquiz', title: 'الاختبار الثالث: أطوار الانقسام الميوزي الأول', color: 'hover:border-blue-400 hover:bg-blue-50' },
    { id: 'fourthquiz', title: 'الاختبار الرابع: أطوار الانقسام الميوزي الثاني', color: 'hover:border-blue-400 hover:bg-blue-50' },
    { id: 'fifthquiz', title: 'الاختبار الخامس: المقارنة وظاهرة العبور', color: 'hover:border-blue-400 hover:bg-blue-50' },
  ];

  return (
    <div className="max-w-4xl mx-auto p-8 text-right" dir="rtl">
      
      {/* عنوان الصفحة */}
      <header className="mb-12 flex items-center gap-4 border-b-2 border-gray-50 pb-6">
        <span className="text-5xl">📝</span> 
        <div>
          <h1 className="text-4xl font-black text-gray-900">اختبار على الدرس كامل</h1>
          <p className="text-gray-500 mt-1 font-medium">اختر المستوى وابدأ قياس مهاراتك</p>
        </div>
      </header>

      {/* الكود الجديد للصورة هنا */}
      <div className="w-full h-72 bg-gray-50 rounded-[2.5rem] border-2 border-gray-100 flex items-center justify-center mb-12 overflow-hidden shadow-sm">
        <img 
          src="/images/imagequiz.jpeg" // غيري quiz-cover.jpg لاسم الصورة اللي عندك في فولدر images
          alt="غلاف الاختبارات" 
          className="w-full h-full object-cover" 
        />
      </div>

      {/* مستطيلات الاختبارات */}
      <div className="grid gap-4">
        {quizLinks.map((quiz, index) => (
          <Link href={`/quiz/${quiz.id}`} key={quiz.id} className="block group">
            <div className={`flex items-center justify-between p-6 bg-white border-2 border-gray-100 rounded-2xl transition-all duration-300 group-hover:shadow-md group-active:scale-[0.98] ${quiz.color}`}>
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-black text-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold text-gray-700 group-hover:text-blue-900">{quiz.title}</h3>
              </div>
              
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-gray-300 group-hover:text-blue-600 group-hover:bg-blue-50 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <footer className="mt-16 text-center">
        <Link href="/">
          <button className="text-sm text-gray-400 hover:text-blue-600 font-bold transition-colors uppercase tracking-widest">
            ← العودة للرئيسية
          </button>
        </Link>
      </footer>
    </div>
  );
}
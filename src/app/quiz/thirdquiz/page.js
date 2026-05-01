"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function ThirdQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const questions = [
    {
      questionText: "تتجمع الكروموسومات في الانقسام الميوزي الأول في صورة أزواج تسمى:",
      answerOptions: [
        { answerText: "المجموعة الثنائية", isCorrect: false },
        { answerText: "المجموعة الرباعية", isCorrect: true },
        { answerText: "خيوط المغزل", isCorrect: false },
        { answerText: "السنترومير", isCorrect: false },
      ],
    },
    {
      questionText: "ما هي أهمية ظاهرة العبور الوراثي؟",
      answerOptions: [
        { answerText: "زيادة عدد الكروموسومات", isCorrect: false },
        { answerText: "تثبيت الصفات الوراثية", isCorrect: false },
        { answerText: "تنوع الصفات الوراثية بين أفراد النوع الواحد", isCorrect: true },
        { answerText: "تسريع عملية الانقسام", isCorrect: false },
      ],
    },
    {
      questionText: "في أي طور من الميوزي الأول تبتعد الكروموسومات المتماثلة عن بعضها؟",
      answerOptions: [
        { answerText: "الطور التمهيدي الأول", isCorrect: false },
        { answerText: "الطور الانفصالي الأول", isCorrect: true },
        { answerText: "الطور النهائي الأول", isCorrect: false },
        { answerText: "الطور البيني", isCorrect: false },
      ],
    },
  ];

  const handleAnswerClick = (isCorrect) => {
    setSelectedAnswer(isCorrect);
    if (isCorrect) setScore(score + 1);
    setTimeout(() => {
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < questions.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer(null);
      } else { setShowScore(true); }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center text-right" dir="rtl">
      <div className="max-w-2xl w-full bg-white rounded-[2.5rem] shadow-xl p-10 border border-gray-100">
        {showScore ? (
          <div className="text-center py-10">
            <div className="text-7xl mb-6">🏆</div>
            <h2 className="text-4xl font-black text-gray-900 mb-4">انتهى الاختبار الثالث!</h2>
            <p className="text-2xl text-blue-600 font-bold mb-8">درجتك هي: {score} من {questions.length}</p>
            <div className="flex flex-col gap-4">
              <Link href="/quiz">
                <button className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 shadow-lg">العودة لقائمة الاختبارات</button>
              </Link>
              <Link href="/">
                <button className="w-full py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold hover:bg-gray-200">الخروج للرئيسية</button>
              </Link>
            </div>
          </div>
        ) : (
          <>
            <header className="mb-10">
              <span className="text-sm font-black text-blue-400 tracking-widest uppercase">السؤال {currentQuestion + 1} / {questions.length}</span>
              <div className="w-full bg-gray-100 h-2 rounded-full mt-4 overflow-hidden">
                <div className="bg-blue-600 h-full transition-all duration-500" style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}></div>
              </div>
            </header>
            <section>
              <h2 className="text-2xl font-black text-gray-800 mb-8 leading-relaxed">{questions[currentQuestion].questionText}</h2>
              <div className="grid gap-4">
                {questions[currentQuestion].answerOptions.map((option, index) => (
                  <button key={index} onClick={() => handleAnswerClick(option.isCorrect)} disabled={selectedAnswer !== null}
                    className={`p-5 text-right rounded-2xl border-2 font-bold transition-all ${selectedAnswer === null ? 'border-gray-100 hover:border-blue-400 hover:bg-blue-50' : option.isCorrect ? 'border-green-500 bg-green-50 text-green-700 scale-[1.02]' : 'border-red-100 text-gray-300 opacity-50'}`}>{option.answerText}</button>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
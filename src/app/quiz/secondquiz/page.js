"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function SecondQuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const questions = [
    {
      questionText: "ما هو الطور الذي يسبق الانقسام الفعلي وتتضاعف فيه المادة الوراثية؟",
      answerOptions: [
        { answerText: "الطور التمهيدي", isCorrect: false },
        { answerText: "الطور البيني", isCorrect: true },
        { answerText: "الطور الاستوائي", isCorrect: false },
        { answerText: "الطور النهائي", isCorrect: false },
      ],
    },
    {
      questionText: "في أي طور تختفي النوية والغشاء النووي؟",
      answerOptions: [
        { answerText: "الطور التمهيدي", isCorrect: true },
        { answerText: "الطور الانفصالي", isCorrect: false },
        { answerText: "الطور النهائي", isCorrect: false },
        { answerText: "الطور البيني", isCorrect: false },
      ],
    },
    {
      questionText: "ينتهي الانقسام الميتوزي بتكوين خليتين بكل منهما عدد كروموسومات يعادل:",
      answerOptions: [
        { answerText: "نصف عدد الخلية الأم", isCorrect: false },
        { answerText: "ضعف عدد الخلية الأم", isCorrect: false },
        { answerText: "نفس عدد الخلية الأم (2n)", isCorrect: true },
        { answerText: "صفر كروموسوم", isCorrect: false },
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
      } else {
        setShowScore(true);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex items-center justify-center text-right" dir="rtl">
      <div className="max-w-2xl w-full bg-white rounded-[2.5rem] shadow-xl p-10 border border-gray-100">
        
        {showScore ? (
          /* شاشة النتيجة النهائية */
          <div className="text-center py-10">
            <div className="text-7xl mb-6">🏆</div>
            <h2 className="text-4xl font-black text-gray-900 mb-4">انتهى الاختبار الثاني!</h2>
            <p className="text-2xl text-blue-600 font-bold mb-8">
              درجتك هي: {score} من {questions.length}
            </p>
            
            <div className="flex flex-col gap-4">
              <Link href="/quiz">
                <button className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
                  العودة لقائمة الاختبارات
                </button>
              </Link>
              
              {/* إضافة زرار الرئيسية هنا */}
              <Link href="/">
                <button className="w-full py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold hover:bg-gray-200 transition-all">
                  الخروج للرئيسية
                </button>
              </Link>
            </div>
          </div>
        ) : (
          /* شاشة الأسئلة */
          <>
            <header className="mb-10">
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-black text-blue-400 tracking-widest uppercase">
                  السؤال {currentQuestion + 1} / {questions.length}
                </span>
                <Link href="/quiz" className="text-gray-300 hover:text-red-400 font-bold transition-colors">إلغاء</Link>
              </div>
              <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-600 h-full transition-all duration-500" 
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                ></div>
              </div>
            </header>

            <section>
              <h2 className="text-2xl font-black text-gray-800 mb-8 leading-relaxed">
                {questions[currentQuestion].questionText}
              </h2>
              <div className="grid gap-4">
                {questions[currentQuestion].answerOptions.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerClick(option.isCorrect)}
                    disabled={selectedAnswer !== null}
                    className={`p-5 text-right rounded-2xl border-2 font-bold transition-all
                      ${selectedAnswer === null 
                        ? 'border-gray-100 hover:border-blue-400 hover:bg-blue-50 text-gray-600 hover:shadow-sm' 
                        : option.isCorrect 
                          ? 'border-green-500 bg-green-50 text-green-700 scale-[1.02]' 
                          : 'border-red-100 text-gray-300 opacity-50'
                      }`}
                  >
                    {option.answerText}
                  </button>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
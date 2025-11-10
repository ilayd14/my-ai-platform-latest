import { useParams, Link } from "react-router-dom";

// Mock data - In a real app, this would come from an API
const mockQuizzes = [
  {
    id: 1,
    title: 'Matematik 1. Dönem Sınavı',
    date: '2023-11-01',
    duration: 45,
    questions: [
      {
        id: 1,
        type: 'multiple_choice',
        text: 'İki karenin alanları toplamı 169 cm² dir. Bu karelerin çevreleri toplamı 68 cm olduğuna göre, bu karelerin birer kenar uzunlukları farkı kaç cm dir?',
        options: [
          '2',
          '3',
          '4',
          '5'
        ],
        correctAnswer: 2
      },
      {
        id: 2,
        type: 'open_ended',
        text: 'Bir üçgenin iç açıları 2, 3 ve 4 ile orantılıdır. Buna göre en büyük dış açısı kaç derecedir?',
        answer: '140°'
      }
    ]
  },
  // Add more mock quizzes as needed
];

const QuizDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const quiz = mockQuizzes.find(q => q.id === parseInt(id || ''));

  if (!quiz) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Quiz bulunamadı</h1>
          <Link 
            to="/past-quizzes" 
            className="text-blue-600 hover:text-blue-800"
          >
            ← Geçmiş Quizlerime Dön
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link 
            to="/past-quizzes" 
            className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700 mb-4"
          >
            <svg className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Geçmiş Quizlerime Dön
          </Link>
          
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{quiz.title}</h1>
              <p className="text-gray-500 mt-1">
                Oluşturulma Tarihi: {new Date(quiz.date).toLocaleDateString('tr-TR')} • {quiz.duration} dakika
              </p>
            </div>
            <Link
              to="/create-quiz"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
            >
              Yeni Quiz Oluştur
            </Link>
          </div>
        </div>

        <div className="bg-white shadow overflow-hidden sm:rounded-lg">
          <div className="px-4 py-5 sm:px-6">
            <h2 className="text-lg font-medium text-gray-900">
              Quiz Soruları
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Bu bölümde quizdeki tüm soruları görüntüleyebilirsiniz.
            </p>
          </div>
          
          <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
            <div className="space-y-8">
              {quiz.questions.map((question, index) => (
                <div key={question.id} className="border-l-4 border-blue-200 pl-4 py-2">
                  <div className="flex items-start">
                    <span className="font-medium text-gray-700 mr-2">{index + 1}.</span>
                    <div className="flex-1">
                      <p className="text-gray-800">{question.text}</p>
                      
                      {question.type === 'multiple_choice' ? (
                        <div className="mt-3 space-y-2">
                          <p className="text-sm font-medium text-gray-700">Seçenekler:</p>
                          <ul className="space-y-2">
                            {question.options?.map((option, i) => (
                              <li 
                                key={i} 
                                className={`flex items-center p-2 rounded ${i === question.correctAnswer ? 'bg-green-50 border border-green-200' : 'bg-gray-50'}`}
                              >
                                <span className={`inline-flex items-center justify-center h-5 w-5 rounded-full text-sm font-medium mr-2 ${i === question.correctAnswer ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-800'}`}>
                                  {String.fromCharCode(65 + i)}
                                </span>
                                <span className={i === question.correctAnswer ? 'font-medium text-green-800' : 'text-gray-700'}>
                                  {option}
                                  {i === question.correctAnswer && (
                                    <span className="ml-2 inline-flex items-center text-green-600 text-xs">
                                      <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                      </svg>
                                      Doğru Cevap
                                    </span>
                                  )}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <div className="mt-3">
                          <p className="text-sm font-medium text-gray-700 mb-1">Cevap:</p>
                          <div className="bg-blue-50 p-3 rounded-md border border-blue-100">
                            <p className="text-blue-800">{question.answer}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-gray-50 px-4 py-4 sm:px-6 flex justify-end">
            <Link
              to="/past-quizzes"
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Listeye Dön
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizDetailsPage;

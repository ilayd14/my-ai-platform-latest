import { useState, useRef, ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  Plus, 
  X, 
  Upload
} from "lucide-react";

type QuestionType = 'multiple_choice' | 'open_ended' | 'both';

interface Question {
  id: number;
  type: QuestionType;
  text: string;
  options?: string[];
  correctAnswer?: number;
  answer?: string;
  isGenerating?: boolean;
}

interface UploadedFile {
  name: string;
  size: number;
  type: string;
  lastModified: number;
}

export default function CreateQuizPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [quizDuration] = useState(30);
  const [isPublishing, setIsPublishing] = useState(false);
  const [, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [questionType, setQuestionType] = useState<'multiple_choice' | 'open_ended' | 'both'>('both');
  const [multipleChoiceCount, setMultipleChoiceCount] = useState(7);
  const [openEndedCount, setOpenEndedCount] = useState(3);

  const addQuestion = (type: QuestionType = 'multiple_choice') => {
    const newQuestion: Question = {
      id: questions.length + 1,
      type,
      text: "",
      ...(type === 'multiple_choice' ? { options: ["", "", "", ""], correctAnswer: 0 } : { answer: "" })
    };
    setQuestions([...questions, newQuestion]);
  };

  const generateQuestions = async () => {
    if (!uploadedFile) return;
    
    try {
      setIsUploading(true);
      
      // Calculate number of each question type based on user selection
      let multipleChoiceToGenerate = 0;
      let openEndedToGenerate = 0;
      
      if (questionType === 'multiple_choice') {
        multipleChoiceToGenerate = multipleChoiceCount;
      } else if (questionType === 'open_ended') {
        openEndedToGenerate = openEndedCount;
      } else { // both
        multipleChoiceToGenerate = multipleChoiceCount;
        openEndedToGenerate = openEndedCount;
      }
      
      // Generate mock questions based on the counts
      const mockQuestions: Question[] = [];
      
      // Add multiple choice questions
      for (let i = 0; i < multipleChoiceToGenerate; i++) {
        mockQuestions.push({
          id: mockQuestions.length + 1,
          type: 'multiple_choice',
          text: `Yüklediğiniz belgeye göre, aşağıdakilerden hangisi doğrudur? (Soru ${i + 1})`,
          options: [
            'Birinci seçenek',
            'İkinci seçenek',
            'Üçüncü seçenek',
            'Dördüncü seçenek'
          ],
          correctAnswer: 0,
          isGenerating: false
        });
      }
      
      // Add open-ended questions
      for (let i = 0; i < openEndedToGenerate; i++) {
        mockQuestions.push({
          id: mockQuestions.length + 1,
          type: 'open_ended',
          text: `Yüklediğiniz belgeye göre, ana fikir nedir? (Soru ${i + 1})`,
          answer: '',
          isGenerating: false
        });
      }
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setQuestions(mockQuestions);
    } catch (error) {
      console.error('Error generating questions:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file type (allow PDF, DOCX, and TXT)
      const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
      if (!validTypes.includes(file.type) && !file.name.endsWith('.pdf') && !file.name.endsWith('.docx') && !file.name.endsWith('.txt')) {
        alert('Lütfen geçerli bir dosya türü seçin (PDF, DOCX veya TXT)');
        return;
      }
      
      // Check file size (max 10MB)
      const maxSize = 10 * 1024 * 1024; // 10MB
      if (file.size > maxSize) {
        alert('Dosya boyutu çok büyük. Maksimum 10MB boyutunda dosya yükleyebilirsiniz.');
        return;
      }
      
      setUploadedFile({
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified
      });
      
      // Only generate questions if there are no existing questions
      // This preserves the user's selections when changing files
      if (questions.length === 0) {
        generateQuestions();
      }
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Remove file function is kept for future use
  // const removeFile = () => {
  //   setUploadedFile(null);
  //   setQuestions([]);
  //   if (fileInputRef.current) {
  //     fileInputRef.current.value = '';
  //   }
  // };

  const removeQuestion = (index: number) => {
    const updatedQuestions = [...questions];
    updatedQuestions.splice(index, 1);
    setQuestions(updatedQuestions);
  };

  const addOption = (questionIndex: number) => {
    const updatedQuestions = [...questions];
    if (updatedQuestions[questionIndex].options) {
      updatedQuestions[questionIndex].options?.push("");
      setQuestions(updatedQuestions);
    }
  };

  const removeOption = (questionIndex: number, optionIndex: number) => {
    const updatedQuestions = [...questions];
    const options = updatedQuestions[questionIndex].options;
    if (options && options.length > 2) {
      options.splice(optionIndex, 1);
      // Adjust correct answer if needed
      if (updatedQuestions[questionIndex].correctAnswer !== undefined && 
          updatedQuestions[questionIndex].correctAnswer! >= optionIndex) {
        updatedQuestions[questionIndex].correctAnswer = Math.max(0, updatedQuestions[questionIndex].correctAnswer! - 1);
      }
      setQuestions(updatedQuestions);
    }
  };

  const handleOptionChange = (questionIndex: number, optionIndex: number, value: string) => {
    const updatedQuestions = [...questions];
    if (updatedQuestions[questionIndex].options) {
      updatedQuestions[questionIndex].options![optionIndex] = value;
      setQuestions(updatedQuestions);
    }
  };

  const handleAnswerChange = (questionIndex: number, value: string) => {
    const updatedQuestions = [...questions];
    updatedQuestions[questionIndex].answer = value;
    setQuestions(updatedQuestions);
  };

  const handlePublish = async () => {
    if (!uploadedFile) {
      alert('Lütfen önce bir dosya yükleyin');
      return;
    }
    
    try {
      setIsPublishing(true);
      
      // Generate questions based on user selection
      await generateQuestions();
      
      // In a real app, you would send this data to your backend
      const quizData = {
        title: uploadedFile.name.replace(/\.[^/.]+$/, ''), // Remove file extension
        duration: quizDuration,
        questions,
        file: uploadedFile,
        createdAt: new Date().toISOString(),
        totalQuestions: questions.length,
        questionTypes: {
          multiple_choice: questions.filter(q => q.type === 'multiple_choice').length,
          open_ended: questions.filter(q => q.type === 'open_ended').length
        }
      };
      
      console.log("Creating quiz:", quizData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Generate a unique ID for the quiz
      const quizId = `quiz-${Date.now()}`;
      
      // In a real app, you would save the quiz data to your database here
      // and then redirect to the quiz page
      
      // Redirect to the quiz page with the quiz ID
      navigate(`/quiz/${quizId}`);
      
    } catch (error) {
      console.error('Error creating quiz:', error);
      alert('Sınav oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <nav className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <button 
                  onClick={() => navigate(-1)}
                  className="mr-4 p-1 rounded-full text-gray-500 hover:bg-gray-100"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">Yeni Sınav Oluştur</h1>
                  {questions.length > 0 && (
                    <p className="text-sm text-gray-500">
                      {questions.length} soru
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={handlePublish}
                  disabled={isPublishing}
                  className={`px-4 py-2 rounded-lg text-sm font-medium text-white ${
                    isPublishing ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {isPublishing ? 'Yayınlanıyor...' : 'Yayınla'}
                </button>
              </div>
            </div>
          </div>
        </nav>

      {/* Main Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* File Upload Section */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Dosya Yükle</h2>
          
          {!uploadedFile ? (
            <div 
              onClick={triggerFileInput}
              className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer hover:border-blue-500 transition-colors"
            >
              <div className="space-y-1 text-center">
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="flex text-sm text-gray-600">
                  <span className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none">
                    <span>Dosya Seçin</span>
                    <input 
                      ref={fileInputRef}
                      id="file-upload" 
                      name="file-upload" 
                      type="file" 
                      className="sr-only"
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx,.txt"
                    />
                  </span>
                  <p className="pl-1">veya sürükleyip bırakın</p>
                </div>
                <p className="text-xs text-gray-500">PDF, DOC, DOCX veya TXT dosyaları</p>
              </div>
            </div>
          ) : (
            <div className="mt-2 p-4 border border-gray-200 rounded-lg bg-gray-50">
              {questions.map((question, qIndex) => (
                <div key={question.id} className="mb-6 p-4 bg-white rounded-lg shadow-sm border border-gray-200">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-sm font-medium text-gray-700">Soru {qIndex + 1}</h3>
                    <button
                      type="button"
                      onClick={() => removeQuestion(qIndex)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  
                  <div className="mb-4">
                    <input
                      type="text"
                      value={question.text}
                      onChange={(e) => {
                        const updatedQuestions = [...questions];
                        updatedQuestions[qIndex].text = e.target.value;
                        setQuestions(updatedQuestions);
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Soru metnini girin"
                    />
                  </div>

                  {question.type === 'multiple_choice' ? (
                    <div className="space-y-2">
                      {question.options?.map((option, oIndex) => (
                        <div key={oIndex} className="flex items-center">
                          <input
                            type="radio"
                            name={`question-${qIndex}`}
                            checked={question.correctAnswer === oIndex}
                            onChange={() => {
                              const updatedQuestions = [...questions];
                              updatedQuestions[qIndex].correctAnswer = oIndex;
                              setQuestions(updatedQuestions);
                            }}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                          />
                          <input
                            type="text"
                            value={option}
                            onChange={(e) => handleOptionChange(qIndex, oIndex, e.target.value)}
                            className="ml-2 flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            placeholder={`Seçenek ${oIndex + 1}`}
                          />
                          {question.options && question.options.length > 2 && (
                            <button
                              type="button"
                              onClick={() => removeOption(qIndex, oIndex)}
                              className="ml-2 p-1 text-gray-400 hover:text-red-500"
                            >
                              <X className="h-5 w-5" />
                            </button>
                          )}
                        </div>
                      ))}

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => addOption(qIndex)}
                          className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800"
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Seçenek Ekle
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">Cevap</label>
                      <textarea
                        value={question.answer || ''}
                        onChange={(e) => handleAnswerChange(qIndex, e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        rows={3}
                        placeholder="Açık uçlu soru için örnek cevap girin"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Question Type Selection */}
          {!uploadedFile && (
            <div className="mt-6 bg-white p-6 rounded-xl shadow-sm">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Soru Türü ve Sayısı</h3>
              
              <div className="space-y-4">
                <div className="flex space-x-6">
                  <div className="flex items-center">
                    <input
                      id="question-type-both"
                      name="question-type"
                      type="radio"
                      checked={questionType === 'both'}
                      onChange={() => setQuestionType('both')}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <label htmlFor="question-type-both" className="ml-2 block text-sm font-medium text-gray-700">
                      Her İkisi
                    </label>
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      id="question-type-multiple"
                      name="question-type"
                      type="radio"
                      checked={questionType === 'multiple_choice'}
                      onChange={() => setQuestionType('multiple_choice')}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <label htmlFor="question-type-multiple" className="ml-2 block text-sm font-medium text-gray-700">
                      Sadece Çoktan Seçmeli
                    </label>
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      id="question-type-open"
                      name="question-type"
                      type="radio"
                      checked={questionType === 'open_ended'}
                      onChange={() => setQuestionType('open_ended')}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <label htmlFor="question-type-open" className="ml-2 block text-sm font-medium text-gray-700">
                      Sadece Açık Uçlu
                    </label>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className={`${questionType !== 'open_ended' ? 'opacity-100' : 'opacity-50'}`}>
                    <div className="flex justify-between items-center mb-2">
                      <label htmlFor="multiple-choice-count" className="block text-sm font-medium text-gray-700">
                        Çoktan Seçmeli Soru Sayısı
                      </label>
                      <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        {multipleChoiceCount} soru
                      </span>
                    </div>
                    <input
                      type="range"
                      id="multiple-choice-count"
                      min="1"
                      max="20"
                      value={multipleChoiceCount}
                      onChange={(e) => setMultipleChoiceCount(parseInt(e.target.value))}
                      disabled={questionType === 'open_ended'}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>1</span>
                      <span>20</span>
                    </div>
                  </div>
                  
                  <div className={`${questionType !== 'multiple_choice' ? 'opacity-100' : 'opacity-50'}`}>
                    <div className="flex justify-between items-center mb-2">
                      <label htmlFor="open-ended-count" className="block text-sm font-medium text-gray-700">
                        Açık Uçlu Soru Sayısı
                      </label>
                      <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        {openEndedCount} soru
                      </span>
                    </div>
                    <input
                      type="range"
                      id="open-ended-count"
                      min="1"
                      max="20"
                      value={openEndedCount}
                      onChange={(e) => setOpenEndedCount(parseInt(e.target.value))}
                      disabled={questionType === 'multiple_choice'}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>1</span>
                      <span>20</span>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 mt-4 border-t border-gray-200">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm font-medium text-gray-700">Toplam Soru Sayısı</span>
                    <span className="text-lg font-semibold text-blue-600">
                      {questionType === 'both' ? multipleChoiceCount + openEndedCount : questionType === 'multiple_choice' ? multipleChoiceCount : openEndedCount}
                    </span>
                  </div>
                  <button
                    onClick={handlePublish}
                    disabled={isPublishing || !uploadedFile}
                    className={`w-full py-3 px-4 rounded-lg text-white font-medium ${
                      isPublishing || !uploadedFile
                        ? 'bg-blue-400 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                  >
                    {isPublishing ? 'Oluşturuluyor...' : 'Sınavı Oluştur'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Add Question Buttons */}
          
          {uploadedFile && questions.length > 0 && (
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={() => addQuestion('multiple_choice')}
                className="flex-1 py-3 px-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-colors flex flex-col items-center"
              >
                <Plus className="h-6 w-6 text-blue-500" />
                <span className="mt-1 text-sm font-medium text-gray-700">Çoktan Seçmeli Ekle</span>
              </button>
              <button
                type="button"
                onClick={() => addQuestion('open_ended')}
                className="flex-1 py-3 px-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-colors flex flex-col items-center"
              >
                <Plus className="h-6 w-6 text-blue-500" />
                <span className="mt-1 text-sm font-medium text-gray-700">Açık Uçlu Ekle</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

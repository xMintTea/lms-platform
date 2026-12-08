import { useParams, Link } from "@tanstack/react-router";
import { ChevronLeft, Clock, CheckCircle2, XCircle, AlertCircle, RotateCcw } from "lucide-react";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { useState, useEffect } from "react";
import { useTRPC } from "#/integrations/trpc/react";
import { useQuery } from "@tanstack/react-query";

type QuizState = 'intro' | 'active' | 'review';

interface Answers {
  [questionId: string]: string | string[] | Record<string, string>;
}

export function QuizPage() {
  const { courseId, quizId } = useParams({ from: "/course/$courseId/quiz/$quizId" });
  const trpc = useTRPC();
const { data, isLoading } = useQuery(trpc.quizzes.byId.queryOptions({ courseId, quizId }));


    const quiz = data?.quiz;
    const course = data?.course;

  const [quizState, setQuizState] = useState<QuizState>('intro');
  const [answers, setAnswers] = useState<Answers>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [score, setScore] = useState(0);


  
  useEffect(() => {
    if (quizState !== 'active' || !quiz) return;
    setTimeLeft(quiz.timeLimit * 60);
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [quizState]);


if (isLoading) return <div className="p-8 text-gray-500">Loading quiz...</div>;

  if (!quiz || !course) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <h2 className="text-2xl font-semibold mb-2">Quiz not found</h2>
        <Link to="/course/$courseId" params={{ courseId }} className="text-blue-600 hover:underline">
          Return to Course
        </Link>
      </div>
    );
  }

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleSingleAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleMultipleAnswer = (questionId: string, option: string) => {
    setAnswers(prev => {
      const current = (prev[questionId] as string[]) || [];
      const updated = current.includes(option)
        ? current.filter(o => o !== option)
        : [...current, option];
      return { ...prev, [questionId]: updated };
    });
  };

  const handleMatchingAnswer = (questionId: string, left: string, right: string) => {
    setAnswers(prev => {
      const current = (prev[questionId] as Record<string, string>) || {};
      return { ...prev, [questionId]: { ...current, [left]: right } };
    });
  };

  const handleFillAnswer = (questionId: string, blankIndex: number, value: string) => {
    setAnswers(prev => {
      const current = (prev[questionId] as Record<string, string>) || {};
      return { ...prev, [questionId]: { ...current, [blankIndex]: value } };
    });
  };

  const handleTextAnswer = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = () => {
    let earned = 0;
    for (const question of quiz.questions) {
      const answer = answers[question.id];
      if (question.type === 'single') {
        if (answer === question.correctAnswer) earned += question.points;
      } else if (question.type === 'multiple') {
        const selected = (answer as string[]) || [];
        const correct = question.correctAnswer as string[];
        if (
          selected.length === correct.length &&
          selected.every(s => correct.includes(s))
        ) earned += question.points;
      } else if (question.type === 'matching') {
        const userPairs = (answer as Record<string, string>) || {};
        const allCorrect = question.pairs!.every(
          p => userPairs[p.left] === p.right
        );
        if (allCorrect) earned += question.points;
      } else if (question.type === 'fill') {
        const userFills = (answer as Record<string, string>) || {};
        const allCorrect = question.blanks!.every(
          (b, i) => (userFills[i] || '').trim().toLowerCase() === b.answer.toLowerCase()
        );
        if (allCorrect) earned += question.points;
      } else if (question.type === 'text') {
        // Text answers get partial credit (manual grading simulation)
        if (answer && (answer as string).trim().length > 20) earned += Math.floor(question.points * 0.8);
      }
    }
    setScore(earned);
    setQuizState('review');
  };

  const totalPoints = quiz.questions.reduce((s, q) => s + q.points, 0);
  const percentage = Math.round((score / totalPoints) * 100);

  // Intro screen
  if (quizState === 'intro') {
    return (
      <div className="max-w-2xl mx-auto">
        <Link
          to="/course/$courseId"
          params={{ courseId }}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ChevronLeft size={20} />
          Back to {course.code}
        </Link>

        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="text-center mb-8">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle size={32} className="text-green-600" />
            </div>
            <h1 className="text-3xl font-semibold mb-2">{quiz.title}</h1>
            <p className="text-gray-600">{quiz.description}</p>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <Clock size={24} className="text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-semibold">{quiz.timeLimit}</p>
              <p className="text-sm text-gray-500">minutes</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <AlertCircle size={24} className="text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-semibold">{quiz.questions.length}</p>
              <p className="text-sm text-gray-500">questions</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <CheckCircle2 size={24} className="text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-semibold">{totalPoints}</p>
              <p className="text-sm text-gray-500">total points</p>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <h3 className="font-medium text-yellow-800 mb-2">Before you start:</h3>
            <ul className="text-sm text-yellow-700 space-y-1 list-disc list-inside">
              <li>You have {quiz.timeLimit} minutes to complete this quiz</li>
              <li>You have {quiz.maxAttempts} attempt{quiz.maxAttempts > 1 ? 's' : ''} for this quiz</li>
              <li>Once started, the timer cannot be paused</li>
              <li>Make sure you have a stable internet connection</li>
            </ul>
          </div>

          <Button onClick={() => setQuizState('active')} size="lg" className="w-full">
            Start Quiz
          </Button>
        </div>
      </div>
    );
  }

  // Review / Results screen
  if (quizState === 'review') {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
          <div className="text-center mb-6">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
              percentage >= 80 ? 'bg-green-100' : percentage >= 60 ? 'bg-yellow-100' : 'bg-red-100'
            }`}>
              {percentage >= 80 ? (
                <CheckCircle2 size={40} className="text-green-600" />
              ) : (
                <XCircle size={40} className={percentage >= 60 ? 'text-yellow-600' : 'text-red-600'} />
              )}
            </div>
            <h1 className="text-3xl font-semibold mb-2">Quiz Complete!</h1>
            <p className="text-gray-600">{quiz.title}</p>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-3xl font-semibold text-blue-600">{score}</p>
              <p className="text-sm text-gray-500">Points Earned</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-3xl font-semibold text-blue-600">{totalPoints}</p>
              <p className="text-sm text-gray-500">Total Points</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className={`text-3xl font-semibold ${
                percentage >= 90 ? 'text-green-600' : percentage >= 70 ? 'text-blue-600' : 'text-red-600'
              }`}>{percentage}%</p>
              <p className="text-sm text-gray-500">Final Score</p>
            </div>
          </div>

          <div className="flex gap-3">
            <Link to="/course/$courseId" params={{ courseId }} className="flex-1">
              <Button variant="outline" className="w-full gap-2">
                <ChevronLeft size={16} />
                Back to Course
              </Button>
            </Link>
            <Button
              className="flex-1 gap-2"
              onClick={() => {
                setAnswers({});
                setScore(0);
                setQuizState('intro');
              }}
            >
              <RotateCcw size={16} />
              Retake Quiz
            </Button>
          </div>
        </div>

        {/* Answer Review */}
        <h2 className="text-xl font-semibold mb-4">Question Review</h2>
        <div className="space-y-4">
          {quiz.questions.map((question, idx) => {
            const userAnswer = answers[question.id];
            let isCorrect = false;

            if (question.type === 'single') {
              isCorrect = userAnswer === question.correctAnswer;
            } else if (question.type === 'multiple') {
              const selected = (userAnswer as string[]) || [];
              const correct = question.correctAnswer as string[];
              isCorrect = selected.length === correct.length && selected.every(s => correct.includes(s));
            } else if (question.type === 'matching') {
              const userPairs = (userAnswer as Record<string, string>) || {};
              isCorrect = question.pairs!.every(p => userPairs[p.left] === p.right);
            } else if (question.type === 'fill') {
              const userFills = (userAnswer as Record<string, string>) || {};
              isCorrect = question.blanks!.every((b, i) => (userFills[i] || '').trim().toLowerCase() === b.answer.toLowerCase());
            } else {
              isCorrect = !!userAnswer && (userAnswer as string).trim().length > 20;
            }

            return (
              <div key={question.id} className={`bg-white rounded-lg shadow-sm p-6 border-l-4 ${
                question.type === 'text' ? 'border-blue-400' : isCorrect ? 'border-green-500' : 'border-red-400'
              }`}>
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-medium text-gray-800">
                    Q{idx + 1}. {question.question}
                  </h3>
                  <div className="flex items-center gap-1 shrink-0 ml-3">
                    {question.type === 'text' ? (
                      <span className="text-sm text-blue-600 bg-blue-50 px-2 py-0.5 rounded">Manually graded</span>
                    ) : isCorrect ? (
                      <span className="text-sm text-green-600 flex items-center gap-1">
                        <CheckCircle2 size={16} /> {question.points}/{question.points} pts
                      </span>
                    ) : (
                      <span className="text-sm text-red-600 flex items-center gap-1">
                        <XCircle size={16} /> 0/{question.points} pts
                      </span>
                    )}
                  </div>
                </div>

                {question.type === 'single' && (
                  <div className="space-y-2">
                    {question.options!.map(opt => (
                      <div key={opt} className={`px-3 py-2 rounded text-sm ${
                        opt === question.correctAnswer
                          ? 'bg-green-50 text-green-800 border border-green-300'
                          : opt === userAnswer && !isCorrect
                          ? 'bg-red-50 text-red-800 border border-red-300'
                          : 'bg-gray-50 text-gray-700'
                      }`}>
                        {opt === question.correctAnswer && <span className="font-medium">✓ </span>}
                        {opt === userAnswer && !isCorrect && <span className="font-medium">✗ </span>}
                        {opt}
                      </div>
                    ))}
                  </div>
                )}

                {question.type === 'multiple' && (
                  <div className="space-y-2">
                    {question.options!.map(opt => {
                      const isInCorrect = (question.correctAnswer as string[]).includes(opt);
                      const isSelected = ((userAnswer as string[]) || []).includes(opt);
                      return (
                        <div key={opt} className={`px-3 py-2 rounded text-sm ${
                          isInCorrect ? 'bg-green-50 text-green-800 border border-green-300'
                          : isSelected ? 'bg-red-50 text-red-800 border border-red-300'
                          : 'bg-gray-50 text-gray-700'
                        }`}>
                          {isInCorrect && <span className="font-medium">✓ </span>}
                          {isSelected && !isInCorrect && <span className="font-medium">✗ </span>}
                          {opt}
                        </div>
                      );
                    })}
                  </div>
                )}

                {question.type === 'matching' && (
                  <div className="space-y-2">
                    {question.pairs!.map(pair => {
                      const userRight = ((userAnswer as Record<string, string>) || {})[pair.left];
                      const pairCorrect = userRight === pair.right;
                      return (
                        <div key={pair.left} className={`flex gap-4 items-center px-3 py-2 rounded text-sm ${pairCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
                          <span className="font-medium">{pair.left}</span>
                          <span className="text-gray-400">→</span>
                          <span className={pairCorrect ? 'text-green-700' : 'text-red-700'}>
                            {userRight || '(no answer)'}
                          </span>
                          {!pairCorrect && <span className="text-green-600 text-xs">(correct: {pair.right})</span>}
                        </div>
                      );
                    })}
                  </div>
                )}

                {question.type === 'fill' && (
                  <div className="space-y-2">
                    {question.blanks!.map((blank, i) => {
                      const userVal = ((userAnswer as Record<string, string>) || {})[i] || '';
                      const fillCorrect = userVal.trim().toLowerCase() === blank.answer.toLowerCase();
                      return (
                        <div key={i} className={`px-3 py-2 rounded text-sm ${fillCorrect ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                          <span className="text-gray-600">{blank.sentence.replace('___', `"${userVal || '___'}"`)} </span>
                          {!fillCorrect && <span className="text-green-700">(correct: "{blank.answer}")</span>}
                        </div>
                      );
                    })}
                  </div>
                )}

                {question.type === 'text' && (
                  <div className="bg-gray-50 rounded p-3 text-sm text-gray-700 whitespace-pre-wrap">
                    {(userAnswer as string) || <em className="text-gray-400">No answer provided</em>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Active quiz
  const timePct = (timeLeft / (quiz.timeLimit * 60)) * 100;
  const timeWarning = timePct < 20;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Timer Bar */}
      <div className="bg-white rounded-lg shadow-sm p-4 mb-6 sticky top-[57px] z-10">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold">{quiz.title}</h2>
          <div className={`flex items-center gap-2 font-mono text-lg font-semibold ${timeWarning ? 'text-red-600' : 'text-gray-700'}`}>
            <Clock size={20} />
            {formatTime(timeLeft)}
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all ${timeWarning ? 'bg-red-500' : 'bg-blue-500'}`}
            style={{ width: `${timePct}%` }}
          />
        </div>
      </div>

      {/* Questions */}
      <div className="space-y-6">
        {quiz.questions.map((question, idx) => (
          <div key={question.id} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-gray-500 text-sm">Question {idx + 1} of {quiz.questions.length}</h3>
              <span className="text-sm text-gray-500">{question.points} pts</span>
            </div>
            <p className="text-gray-800 mb-5">{question.question}</p>

            {/* Single Choice */}
            {question.type === 'single' && (
              <div className="space-y-3">
                {question.options!.map(opt => (
                  <label
                    key={opt}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                      answers[question.id] === opt
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={opt}
                      checked={answers[question.id] === opt}
                      onChange={() => handleSingleAnswer(question.id, opt)}
                      className="text-blue-600"
                    />
                    <span className={answers[question.id] === opt ? 'text-blue-700' : 'text-gray-700'}>
                      {opt}
                    </span>
                  </label>
                ))}
              </div>
            )}

            {/* Multiple Choice */}
            {question.type === 'multiple' && (
              <div className="space-y-3">
                <p className="text-sm text-gray-500 mb-3">Select all that apply</p>
                {question.options!.map(opt => {
                  const selected = ((answers[question.id] as string[]) || []).includes(opt);
                  return (
                    <label
                      key={opt}
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                        selected
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <input
                        type="checkbox"
                        value={opt}
                        checked={selected}
                        onChange={() => handleMultipleAnswer(question.id, opt)}
                        className="text-blue-600"
                      />
                      <span className={selected ? 'text-blue-700' : 'text-gray-700'}>{opt}</span>
                    </label>
                  );
                })}
              </div>
            )}

            {/* Matching Pairs */}
            {question.type === 'matching' && (
              <div className="space-y-3">
                <p className="text-sm text-gray-500 mb-3">Match each item on the left with the correct item on the right</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    {question.pairs!.map(pair => (
                      <div key={pair.left} className="bg-gray-100 rounded-lg px-4 py-3 text-sm font-medium text-gray-700">
                        {pair.left}
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    {question.pairs!.map(pair => {
                      const userPairs = (answers[question.id] as Record<string, string>) || {};
                      const rightOptions = question.pairs!.map(p => p.right);
                      return (
                        <select
                          key={pair.left}
                          value={userPairs[pair.left] || ''}
                          onChange={e => handleMatchingAnswer(question.id, pair.left, e.target.value)}
                          className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm text-gray-700 focus:outline-none focus:border-blue-500"
                        >
                          <option value="">Select match...</option>
                          {rightOptions.map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* Fill in the Blank */}
            {question.type === 'fill' && (
              <div className="space-y-4">
                {question.blanks!.map((blank, i) => {
                  const parts = blank.sentence.split('___');
                  const userFills = (answers[question.id] as Record<string, string>) || {};
                  return (
                    <div key={i} className="flex flex-wrap items-center gap-2 text-gray-700">
                      <span>{parts[0]}</span>
                      <input
                        type="text"
                        value={userFills[i] || ''}
                        onChange={e => handleFillAnswer(question.id, i, e.target.value)}
                        placeholder="your answer"
                        className="border-b-2 border-blue-400 px-2 py-1 text-sm focus:outline-none focus:border-blue-600 bg-transparent min-w-24 text-center"
                      />
                      {parts[1] && <span>{parts[1]}</span>}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Text / Essay */}
            {question.type === 'text' && (
              <div>
                <p className="text-sm text-gray-500 mb-2">Write your answer below</p>
                <Textarea
                  value={(answers[question.id] as string) || ''}
                  onChange={e => handleTextAnswer(question.id, e.target.value)}
                  placeholder="Type your answer here..."
                  className="h-40 resize-y"
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Submit */}
      <div className="mt-6 mb-8 flex gap-3">
        <Button onClick={handleSubmit} size="lg" className="flex-1">
          Submit Quiz
        </Button>
        <Link to="/course/$courseId" params={{ courseId }}>
          <Button variant="outline" size="lg">Cancel</Button>
        </Link>
      </div>
    </div>
  );
}

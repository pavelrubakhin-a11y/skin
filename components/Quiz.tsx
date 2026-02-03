'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { quizQuestions, checkRedFlags, getRecommendedBundleId } from '@/data/quiz';
import EmailGate from './EmailGate';
import QuizResults from './QuizResults';
import RedFlagScreen from './RedFlagScreen';

export default function Quiz() {
  const { language, t } = useLanguage();
  const [isStarted, setIsStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [showEmailGate, setShowEmailGate] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [hasRedFlags, setHasRedFlags] = useState(false);

  const currentQuestion = quizQuestions[currentQuestionIndex];
  const totalQuestions = quizQuestions.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  const handleStart = () => {
    setIsStarted(true);
    setCurrentQuestionIndex(0);
    setAnswers({});
  };

  const handleAnswer = (value: string | string[]) => {
    const newAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(newAnswers);

    // Check for red flags immediately after Q4
    if (currentQuestion.id === 'q4_red_flags') {
      if (checkRedFlags(newAnswers)) {
        setHasRedFlags(true);
        setShowResults(true);
        return;
      }
    }

    // Move to next question or finish
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Quiz complete - show email gate
      setShowEmailGate(true);
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleEmailSubmit = (email: string) => {
    setUserEmail(email);
    setShowEmailGate(false);
    setShowResults(true);
  };

  const handleRetake = () => {
    setIsStarted(false);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setShowEmailGate(false);
    setShowResults(false);
    setUserEmail('');
    setHasRedFlags(false);
  };

  // Show results
  if (showResults) {
    if (hasRedFlags) {
      return <RedFlagScreen onBrowseBundles={() => window.location.hash = '#bundles'} onRetake={handleRetake} />;
    }
    const bundleId = getRecommendedBundleId(answers);
    return <QuizResults bundleId={bundleId} answers={answers} onRetake={handleRetake} />;
  }

  // Show email gate
  if (showEmailGate) {
    return <EmailGate answers={answers} onSubmit={handleEmailSubmit} />;
  }

  // Show start screen
  if (!isStarted) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <div className="card-onfy p-12">
          <div className="w-16 h-16 bg-onfy-teal rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          
          <h2 className="text-3xl font-bold mb-4">{t.quiz.startQuiz}</h2>
          
          <p className="text-lg text-onfy-gray mb-8">
            {language === 'de' 
              ? '5 kurze Fragen zu Ihrem Hautproblem. Erhalten Sie eine personalisierte Bundle-Empfehlung.'
              : '5 quick questions about your concern. Get a personalized bundle recommendation.'
            }
          </p>
          
          <button onClick={handleStart} className="btn-primary text-lg">
            {t.quiz.startQuiz}
          </button>
        </div>
      </div>
    );
  }

  // Show quiz questions
  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-medium text-onfy-gray">
            {t.quiz.progress
              .replace('{{current}}', String(currentQuestionIndex + 1))
              .replace('{{total}}', String(totalQuestions))
            }
          </span>
          <span className="text-sm text-onfy-gray">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-onfy-teal h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      <div className="card-onfy p-8 md:p-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">
          {language === 'de' ? currentQuestion.question_de : currentQuestion.question_en}
        </h2>

        {/* Single choice */}
        {currentQuestion.type === 'single' && (
          <div className="space-y-3">
            {currentQuestion.options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                className="w-full text-left p-5 border-2 border-gray-200 rounded-onfy hover:border-onfy-teal hover:bg-onfy-cream transition-all duration-200 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-base font-medium group-hover:text-onfy-teal">
                    {language === 'de' ? option.label_de : option.label_en}
                  </span>
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-onfy-teal transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Multiple choice */}
        {currentQuestion.type === 'multiple' && (
          <div className="space-y-3">
            {currentQuestion.options.map((option) => {
              const isSelected = Array.isArray(answers[currentQuestion.id]) && 
                (answers[currentQuestion.id] as string[]).includes(option.value);
              
              return (
                <button
                  key={option.value}
                  onClick={() => {
                    const currentAnswers = (answers[currentQuestion.id] as string[]) || [];
                    let newAnswers: string[];
                    
                    if (option.value === 'none') {
                      newAnswers = ['none'];
                    } else {
                      newAnswers = currentAnswers.filter(a => a !== 'none');
                      if (isSelected) {
                        newAnswers = newAnswers.filter(a => a !== option.value);
                      } else {
                        newAnswers = [...newAnswers, option.value];
                      }
                    }
                    
                    setAnswers({ ...answers, [currentQuestion.id]: newAnswers });
                  }}
                  className={`w-full text-left p-5 border-2 rounded-onfy transition-all duration-200 ${
                    isSelected
                      ? 'border-onfy-teal bg-onfy-cream'
                      : 'border-gray-200 hover:border-onfy-teal hover:bg-onfy-cream'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-5 h-5 rounded border-2 mr-3 flex items-center justify-center ${
                      isSelected ? 'bg-onfy-teal border-onfy-teal' : 'border-gray-300'
                    }`}>
                      {isSelected && (
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className={`text-base font-medium ${isSelected ? 'text-onfy-teal' : ''}`}>
                      {language === 'de' ? option.label_de : option.label_en}
                    </span>
                  </div>
                </button>
              );
            })}
            
            {/* Continue button for multiple choice */}
            {answers[currentQuestion.id] && (answers[currentQuestion.id] as string[]).length > 0 && (
              <button
                onClick={() => handleAnswer(answers[currentQuestion.id])}
                className="btn-primary w-full mt-6"
              >
                {t.common.continue}
              </button>
            )}
          </div>
        )}

        {/* Back button */}
        {currentQuestionIndex > 0 && (
          <button
            onClick={handleBack}
            className="mt-6 text-onfy-teal hover:text-onfy-darkTeal font-medium flex items-center"
          >
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t.quiz.back}
          </button>
        )}
      </div>
    </div>
  );
}

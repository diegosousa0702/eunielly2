import { useState } from 'react';
import TopBar from './components/TopBar';
import BottomNav from './components/BottomNav';
import HomeScreen from './screens/HomeScreen';
import ExamScreen from './screens/ExamScreen';
import ResultScreen from './screens/ResultScreen';
import HistoryScreen from './screens/HistoryScreen';
import LibraryScreen from './screens/LibraryScreen';
import ProfileScreen from './screens/ProfileScreen';
import { Screen, ExamResult } from './types';
import { AnimatePresence } from 'motion/react';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [examResult, setExamResult] = useState<ExamResult | null>(null);

  const handleStartExam = () => {
    setCurrentScreen('exam');
    setExamResult(null);
  };

  const handleFinishExam = (result: ExamResult) => {
    setExamResult(result);
    setCurrentScreen('result');
  };

  const handleRestart = () => {
    setCurrentScreen('exam');
    setExamResult(null);
  };

  const handleHome = () => {
    setCurrentScreen('home');
    setExamResult(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface overflow-x-hidden">
      <TopBar />
      
      <div className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {currentScreen === 'home' && (
            <HomeScreen key="home" onStartExam={handleStartExam} />
          )}
          {currentScreen === 'exam' && (
            <ExamScreen key="exam" onFinish={handleFinishExam} />
          )}
          {currentScreen === 'result' && examResult && (
            <ResultScreen 
              key="result" 
              result={examResult} 
              onRestart={handleRestart} 
              onHome={handleHome} 
            />
          )}
          {currentScreen === 'history' && (
            <HistoryScreen key="history" />
          )}
          {currentScreen === 'library' && (
            <LibraryScreen key="library" />
          )}
          {currentScreen === 'profile' && (
            <ProfileScreen key="profile" />
          )}
        </AnimatePresence>
      </div>

      <BottomNav currentScreen={currentScreen} onNavigate={setCurrentScreen} />
    </div>
  );
}

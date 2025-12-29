import { useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { HomeDashboard } from './components/HomeDashboard';
import { PastQuestions } from './components/PastQuestions';
import { Timetable } from './components/Timetable';
import { ClassInfo } from './components/ClassInfo';
import { HotGists } from './components/HotGists';
import { GamePredictions } from './components/GamePredictions';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeDashboard onNavigate={handleNavigate} />;
      case 'past-questions':
        return <PastQuestions />;
      case 'timetable':
        return <Timetable />;
      case 'class-info':
        return <ClassInfo />;
      case 'gists':
        return <HotGists />;
      case 'games':
        return <GamePredictions />;
      default:
        return <HomeDashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <main className="relative">
        {renderScreen()}
      </main>

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

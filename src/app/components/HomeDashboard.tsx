import { BookOpen, Calendar, Users, Newspaper, Trophy, Bell, ChevronRight, Clock } from 'lucide-react';

interface HomeDashboardProps {
  onNavigate: (tab: string) => void;
}

export function HomeDashboard({ onNavigate }: HomeDashboardProps) {
  const quickAccessCards = [
    { id: 'past-questions', title: 'Past Questions', icon: BookOpen, color: 'bg-blue-50 text-blue-600' },
    { id: 'timetable', title: 'Timetable', icon: Calendar, color: 'bg-purple-50 text-purple-600' },
    { id: 'class-info', title: 'Class Info', icon: Users, color: 'bg-green-50 text-green-600' },
    { id: 'gists', title: 'Hot Gists', icon: Newspaper, color: 'bg-orange-50 text-orange-600' },
  ];

  const todaySchedule = [
    { time: '9:00 AM', course: 'CSC 201', title: 'Data Structures', venue: 'LT 1' },
    { time: '11:00 AM', course: 'MTH 203', title: 'Linear Algebra', venue: 'LT 3' },
    { time: '2:00 PM', course: 'PHY 202', title: 'Mechanics', venue: 'Lab B' },
  ];

  const reminders = [
    { text: 'CSC 201 Test - Tomorrow', type: 'urgent' },
    { text: 'Submit PHY 202 Assignment - Friday', type: 'normal' },
  ];

  return (
    <div className="pb-20 px-4 pt-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl mb-1">Hi, Wisdom 👋</h1>
        <p className="text-gray-600">Let's make today productive</p>
      </div>

      {/* Reminders */}
      {reminders.length > 0 && (
        <div className="mb-6 space-y-2">
          {reminders.map((reminder, index) => (
            <div
              key={index}
              className={`flex items-start gap-3 p-3 rounded-lg ${
                reminder.type === 'urgent'
                  ? 'bg-red-50 border border-red-200'
                  : 'bg-blue-50 border border-blue-200'
              }`}
            >
              <Bell
                size={18}
                className={reminder.type === 'urgent' ? 'text-red-600 mt-0.5' : 'text-blue-600 mt-0.5'}
              />
              <span className={reminder.type === 'urgent' ? 'text-red-900' : 'text-blue-900'}>
                {reminder.text}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Quick Access Cards */}
      <div className="mb-6">
        <h2 className="mb-3">Quick Access</h2>
        <div className="grid grid-cols-2 gap-3">
          {quickAccessCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                onClick={() => onNavigate(card.id)}
                className="flex flex-col items-center justify-center p-5 bg-white rounded-2xl border border-gray-200 hover:border-indigo-300 hover:shadow-sm transition-all"
              >
                <div className={`p-3 rounded-xl mb-3 ${card.color}`}>
                  <Icon size={24} />
                </div>
                <span className="text-center">{card.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Today's Schedule */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2>Today's Schedule</h2>
          <button
            onClick={() => onNavigate('timetable')}
            className="text-indigo-600 flex items-center gap-1"
          >
            View All
            <ChevronRight size={16} />
          </button>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          {todaySchedule.map((item, index) => (
            <div
              key={index}
              className={`flex items-center gap-3 p-4 ${
                index !== todaySchedule.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              <div className="flex items-center justify-center w-16 h-16 bg-indigo-50 rounded-xl shrink-0">
                <Clock size={20} className="text-indigo-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-gray-600">{item.time}</span>
                  <span className="text-xs px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded">
                    {item.course}
                  </span>
                </div>
                <p className="mb-0.5">{item.title}</p>
                <p className="text-sm text-gray-600">{item.venue}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gamified CTA */}
      <button
        onClick={() => onNavigate('games')}
        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 rounded-2xl flex items-center justify-between hover:from-indigo-700 hover:to-purple-700 transition-all"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-lg">
            <Trophy size={24} />
          </div>
          <div className="text-left">
            <p>VC League Predictions</p>
            <p className="text-sm text-indigo-100">Make your picks & earn points!</p>
          </div>
        </div>
        <ChevronRight size={20} />
      </button>
    </div>
  );
}

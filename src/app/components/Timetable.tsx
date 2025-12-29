import { useState } from 'react';
import { Calendar, Clock, MapPin, Plus, Bell } from 'lucide-react';

export function Timetable() {
  const [selectedDay, setSelectedDay] = useState('Monday');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  const timetableData: Record<string, Array<{ time: string; course: string; title: string; venue: string; color: string }>> = {
    Monday: [
      { time: '9:00 AM', course: 'CSC 201', title: 'Data Structures', venue: 'LT 1', color: 'bg-blue-100 text-blue-700' },
      { time: '11:00 AM', course: 'MTH 203', title: 'Linear Algebra', venue: 'LT 3', color: 'bg-purple-100 text-purple-700' },
      { time: '2:00 PM', course: 'PHY 202', title: 'Mechanics', venue: 'Lab B', color: 'bg-green-100 text-green-700' },
    ],
    Tuesday: [
      { time: '10:00 AM', course: 'CSC 203', title: 'Computer Architecture', venue: 'LT 2', color: 'bg-blue-100 text-blue-700' },
      { time: '1:00 PM', course: 'CSC 205', title: 'Operating Systems', venue: 'Lab A', color: 'bg-orange-100 text-orange-700' },
    ],
    Wednesday: [
      { time: '9:00 AM', course: 'MTH 201', title: 'Mathematical Methods', venue: 'LT 1', color: 'bg-purple-100 text-purple-700' },
      { time: '12:00 PM', course: 'GST 201', title: 'Nigerian Peoples & Culture', venue: 'LT 5', color: 'bg-pink-100 text-pink-700' },
    ],
    Thursday: [
      { time: '8:00 AM', course: 'CSC 201', title: 'Data Structures (Lab)', venue: 'Lab A', color: 'bg-blue-100 text-blue-700' },
      { time: '11:00 AM', course: 'PHY 202', title: 'Mechanics (Lab)', venue: 'Lab B', color: 'bg-green-100 text-green-700' },
      { time: '2:00 PM', course: 'MTH 203', title: 'Linear Algebra Tutorial', venue: 'LT 4', color: 'bg-purple-100 text-purple-700' },
    ],
    Friday: [
      { time: '10:00 AM', course: 'CSC 205', title: 'Operating Systems', venue: 'LT 2', color: 'bg-orange-100 text-orange-700' },
      { time: '1:00 PM', course: 'CSC 207', title: 'Database Management', venue: 'Lab C', color: 'bg-indigo-100 text-indigo-700' },
    ],
  };

  const reminders = [
    { date: 'Tomorrow, 10:00 AM', title: 'CSC 201 Test', type: 'test' },
    { date: 'Friday, 11:59 PM', title: 'PHY 202 Assignment Deadline', type: 'deadline' },
    { date: 'Next Week Mon', title: 'MTH 203 Quiz', type: 'quiz' },
  ];

  return (
    <div className="pb-20 px-4 pt-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl mb-2">Timetable</h1>
        <p className="text-gray-600">Your weekly schedule & reminders</p>
      </div>

      {/* Day Selector */}
      <div className="mb-6 overflow-x-auto hide-scrollbar">
        <div className="flex gap-2 min-w-max pb-2">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                selectedDay === day
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-indigo-300'
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Schedule for Selected Day */}
      <div className="mb-6">
        <h2 className="mb-3">{selectedDay}'s Classes</h2>
        {timetableData[selectedDay].length > 0 ? (
          <div className="space-y-3">
            {timetableData[selectedDay].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-200 p-4 hover:border-indigo-300 transition-colors"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className={`px-3 py-1.5 rounded-lg ${item.color}`}>
                    <Clock size={18} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-sm">
                        {item.course}
                      </span>
                      <span className="text-sm text-gray-600">{item.time}</span>
                    </div>
                    <p className="mb-2">{item.title}</p>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <MapPin size={14} />
                      {item.venue}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-gray-50 rounded-xl p-8 text-center">
            <Calendar size={40} className="text-gray-400 mx-auto mb-2" />
            <p className="text-gray-600">No classes scheduled for {selectedDay}</p>
          </div>
        )}
      </div>

      {/* Reminders Section */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2>Upcoming Reminders</h2>
          <button className="flex items-center gap-1 text-indigo-600 hover:text-indigo-700">
            <Plus size={18} />
            Add
          </button>
        </div>
        <div className="space-y-3">
          {reminders.map((reminder, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-3"
            >
              <div className={`p-2 rounded-lg shrink-0 ${
                reminder.type === 'test' ? 'bg-red-50' :
                reminder.type === 'deadline' ? 'bg-orange-50' :
                'bg-blue-50'
              }`}>
                <Bell size={18} className={
                  reminder.type === 'test' ? 'text-red-600' :
                  reminder.type === 'deadline' ? 'text-orange-600' :
                  'text-blue-600'
                } />
              </div>
              <div className="flex-1 min-w-0">
                <p className="mb-1">{reminder.title}</p>
                <p className="text-sm text-gray-600">{reminder.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

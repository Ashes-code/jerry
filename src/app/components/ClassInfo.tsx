import { useState } from 'react';
import { GraduationCap, BookOpen, User } from 'lucide-react';

export function ClassInfo() {
  const [selectedLevel, setSelectedLevel] = useState('200');

  const levels = ['100', '200', '300', '400'];

  const coursesData: Record<string, Array<{ code: string; title: string; units: number; lecturer: string }>> = {
    '100': [
      { code: 'CSC 101', title: 'Introduction to Computer Science', units: 3, lecturer: 'Dr. Okonkwo' },
      { code: 'MTH 101', title: 'General Mathematics I', units: 3, lecturer: 'Prof. Adeola' },
      { code: 'PHY 101', title: 'General Physics I', units: 3, lecturer: 'Dr. Bello' },
      { code: 'CHM 101', title: 'General Chemistry I', units: 3, lecturer: 'Dr. Williams' },
      { code: 'GST 101', title: 'Use of English', units: 2, lecturer: 'Mr. Ezekiel' },
    ],
    '200': [
      { code: 'CSC 201', title: 'Data Structures & Algorithms', units: 4, lecturer: 'Dr. Adeyemi' },
      { code: 'CSC 203', title: 'Computer Architecture', units: 3, lecturer: 'Prof. Okoro' },
      { code: 'CSC 205', title: 'Operating Systems', units: 3, lecturer: 'Dr. Ibrahim' },
      { code: 'MTH 203', title: 'Linear Algebra', units: 3, lecturer: 'Dr. Chukwu' },
      { code: 'PHY 202', title: 'Mechanics & Properties of Matter', units: 3, lecturer: 'Prof. Eze' },
      { code: 'GST 201', title: 'Nigerian Peoples & Culture', units: 2, lecturer: 'Mr. Nwankwo' },
    ],
    '300': [
      { code: 'CSC 301', title: 'Software Engineering', units: 4, lecturer: 'Prof. Adebayo' },
      { code: 'CSC 303', title: 'Database Management Systems', units: 3, lecturer: 'Dr. Usman' },
      { code: 'CSC 305', title: 'Computer Networks', units: 3, lecturer: 'Dr. Okafor' },
      { code: 'CSC 307', title: 'Artificial Intelligence', units: 3, lecturer: 'Prof. Musa' },
      { code: 'CSC 309', title: 'Web Development', units: 3, lecturer: 'Mr. Akin' },
    ],
    '400': [
      { code: 'CSC 401', title: 'Final Year Project', units: 6, lecturer: 'Various' },
      { code: 'CSC 403', title: 'Compiler Construction', units: 3, lecturer: 'Prof. Adeyemi' },
      { code: 'CSC 405', title: 'Computer Graphics', units: 3, lecturer: 'Dr. Okoro' },
      { code: 'CSC 407', title: 'Cloud Computing', units: 3, lecturer: 'Dr. Johnson' },
      { code: 'CSC 409', title: 'Cybersecurity', units: 3, lecturer: 'Dr. Balogun' },
    ],
  };

  const selectedCourses = coursesData[selectedLevel];
  const totalUnits = selectedCourses.reduce((sum, course) => sum + course.units, 0);

  return (
    <div className="pb-20 px-4 pt-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl mb-2">Class Information</h1>
        <p className="text-gray-600">View courses by level</p>
      </div>

      {/* Level Selector */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        {levels.map((level) => (
          <button
            key={level}
            onClick={() => setSelectedLevel(level)}
            className={`p-4 rounded-xl border-2 transition-all ${
              selectedLevel === level
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-gray-700 border-gray-200 hover:border-indigo-300'
            }`}
          >
            <div className="mb-1">{level}L</div>
            <div className="text-xs opacity-80">Level</div>
          </button>
        ))}
      </div>

      {/* Total Units Card */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-5 mb-6">
        <div className="flex items-center gap-3 mb-2">
          <GraduationCap size={24} />
          <h2 className="text-xl">Level {selectedLevel}</h2>
        </div>
        <p className="text-indigo-100 mb-1">Total Credit Load</p>
        <p className="text-3xl">{totalUnits} Units</p>
      </div>

      {/* Courses List */}
      <div className="space-y-3">
        {selectedCourses.map((course, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border border-gray-200 p-4 hover:border-indigo-300 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3 flex-1">
                <div className="p-2 bg-indigo-50 rounded-lg shrink-0">
                  <BookOpen size={20} className="text-indigo-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-sm">
                      {course.code}
                    </span>
                    <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded text-sm">
                      {course.units} {course.units === 1 ? 'Unit' : 'Units'}
                    </span>
                  </div>
                  <p className="mb-2">{course.title}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <User size={14} />
                    {course.lecturer}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

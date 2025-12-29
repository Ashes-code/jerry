import { useState } from 'react';
import { BookOpen, Download, Eye, Filter, ChevronDown } from 'lucide-react';

export function PastQuestions() {
  const [selectedFaculty, setSelectedFaculty] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const faculties = ['Science', 'Arts', 'Engineering', 'Social Sciences'];
  const departments = ['Computer Science', 'Mathematics', 'Physics', 'Chemistry'];
  const levels = ['100', '200', '300', '400'];

  const pastQuestions = [
    { code: 'CSC 201', title: 'Data Structures & Algorithms', year: '2023', downloads: 234 },
    { code: 'CSC 203', title: 'Computer Architecture', year: '2023', downloads: 189 },
    { code: 'MTH 203', title: 'Linear Algebra', year: '2023', downloads: 156 },
    { code: 'PHY 202', title: 'Mechanics & Properties of Matter', year: '2023', downloads: 143 },
    { code: 'CSC 205', title: 'Operating Systems', year: '2022', downloads: 198 },
    { code: 'MTH 201', title: 'Mathematical Methods', year: '2022', downloads: 167 },
  ];

  const clearFilters = () => {
    setSelectedFaculty('');
    setSelectedDepartment('');
    setSelectedLevel('');
  };

  const hasActiveFilters = selectedFaculty || selectedDepartment || selectedLevel;

  return (
    <div className="pb-20 px-4 pt-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl mb-2">Past Questions</h1>
        <p className="text-gray-600">Access past exam papers to ace your tests</p>
      </div>

      {/* Filter Toggle */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="w-full flex items-center justify-between p-4 bg-white rounded-xl border border-gray-200 mb-4"
      >
        <div className="flex items-center gap-2">
          <Filter size={20} className="text-gray-600" />
          <span>Filter Results</span>
          {hasActiveFilters && (
            <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded text-sm">
              Active
            </span>
          )}
        </div>
        <ChevronDown
          size={20}
          className={`text-gray-600 transition-transform ${showFilters ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Filters */}
      {showFilters && (
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4 space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-2">Faculty</label>
            <select
              value={selectedFaculty}
              onChange={(e) => setSelectedFaculty(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50"
            >
              <option value="">All Faculties</option>
              {faculties.map((faculty) => (
                <option key={faculty} value={faculty}>
                  {faculty}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">Department</label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50"
            >
              <option value="">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">Level</label>
            <div className="grid grid-cols-4 gap-2">
              {levels.map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(selectedLevel === level ? '' : level)}
                  className={`p-3 rounded-lg border transition-colors ${
                    selectedLevel === level
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white border-gray-200 hover:border-indigo-300'
                  }`}
                >
                  {level}L
                </button>
              ))}
            </div>
          </div>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="w-full py-2 text-indigo-600 hover:text-indigo-700"
            >
              Clear All Filters
            </button>
          )}
        </div>
      )}

      {/* Past Questions List */}
      <div className="space-y-3">
        {pastQuestions.map((pq, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border border-gray-200 p-4 hover:border-indigo-300 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-indigo-50 rounded-lg shrink-0">
                  <BookOpen size={20} className="text-indigo-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-sm">
                      {pq.code}
                    </span>
                    <span className="text-xs text-gray-500">{pq.year}</span>
                  </div>
                  <p className="mb-1">{pq.title}</p>
                  <p className="text-sm text-gray-600">{pq.downloads} downloads</p>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors">
                <Eye size={16} />
                View
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                <Download size={16} />
                Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

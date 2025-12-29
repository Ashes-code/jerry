import { Newspaper, TrendingUp, Clock } from 'lucide-react';

export function HotGists() {
  const gists = [
    {
      title: 'New Library Extension Opens Next Week',
      summary: 'The university library announces the opening of a new 3-floor extension with 500+ study spaces, high-speed internet, and 24/7 access.',
      timestamp: '2 hours ago',
      category: 'Campus News',
      trending: true,
    },
    {
      title: 'SUG Elections: Voting Starts Monday',
      summary: 'Student Union Government elections will commence on Monday, 8:00 AM. All eligible students are encouraged to exercise their voting rights.',
      timestamp: '5 hours ago',
      category: 'Student Life',
      trending: true,
    },
    {
      title: 'Faculty of Science Week 2024 Announced',
      summary: 'Science week will feature guest lectures, project exhibitions, and competitions. Registration is now open for all interested participants.',
      timestamp: '8 hours ago',
      category: 'Events',
      trending: false,
    },
    {
      title: 'Free CV Writing Workshop This Saturday',
      summary: 'Career Services is hosting a free workshop on crafting professional CVs and cover letters. Limited slots available - register early!',
      timestamp: '12 hours ago',
      category: 'Career',
      trending: false,
    },
    {
      title: 'Campus Shuttle Schedule Updated',
      summary: 'New shuttle routes added to serve hostels A-F. Check the updated schedule for pickup times and locations.',
      timestamp: '1 day ago',
      category: 'Transport',
      trending: false,
    },
    {
      title: 'Tech Hackathon: ₦500k Prize Pool',
      summary: 'Join ABSU\'s first tech hackathon! Form teams of 3-5 and compete to build innovative solutions. Registration closes this Friday.',
      timestamp: '1 day ago',
      category: 'Events',
      trending: true,
    },
    {
      title: 'Semester Exam Timetable Released',
      summary: 'The academic office has published the semester examination timetable. Students can view it on the portal or download the PDF.',
      timestamp: '2 days ago',
      category: 'Academics',
      trending: false,
    },
  ];

  const categories = ['All', 'Campus News', 'Events', 'Student Life', 'Academics', 'Career'];

  return (
    <div className="pb-20 px-4 pt-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl mb-2">Hot Gists 🔥</h1>
        <p className="text-gray-600">Stay updated with campus happenings</p>
      </div>

      {/* Category Filter */}
      <div className="mb-6 overflow-x-auto hide-scrollbar">
        <div className="flex gap-2 min-w-max pb-2">
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-lg hover:border-indigo-300 transition-colors whitespace-nowrap"
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Gists Feed */}
      <div className="space-y-4">
        {gists.map((gist, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border border-gray-200 p-4 hover:border-indigo-300 transition-colors cursor-pointer"
          >
            {/* Header */}
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded text-xs">
                {gist.category}
              </span>
              {gist.trending && (
                <span className="flex items-center gap-1 px-2 py-1 bg-orange-50 text-orange-700 rounded text-xs">
                  <TrendingUp size={12} />
                  Trending
                </span>
              )}
              <span className="flex items-center gap-1 text-xs text-gray-500 ml-auto">
                <Clock size={12} />
                {gist.timestamp}
              </span>
            </div>

            {/* Content */}
            <h3 className="mb-2">{gist.title}</h3>
            <p className="text-gray-600 leading-relaxed">{gist.summary}</p>
          </div>
        ))}
      </div>

      {/* Load More */}
      <button className="w-full mt-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-xl hover:border-indigo-300 hover:text-indigo-600 transition-colors">
        Load More Gists
      </button>
    </div>
  );
}

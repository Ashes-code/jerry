import { Trophy, TrendingUp, Award, Target } from 'lucide-react';

export function GamePredictions() {
  const userStats = {
    points: 245,
    rank: 12,
    totalPredictions: 18,
    accuracy: 67,
  };

  const matches = [
    {
      id: 1,
      teamA: 'Science Faculty',
      teamB: 'Engineering',
      date: 'Tomorrow, 4:00 PM',
      venue: 'Main Field',
      status: 'upcoming',
    },
    {
      id: 2,
      teamA: 'Arts Faculty',
      teamB: 'Social Sciences',
      date: 'Saturday, 2:00 PM',
      venue: 'Stadium',
      status: 'upcoming',
    },
    {
      id: 3,
      teamA: 'Management',
      teamB: 'Law Faculty',
      date: 'Sunday, 10:00 AM',
      venue: 'Main Field',
      status: 'upcoming',
    },
  ];

  const recentResults = [
    {
      teamA: 'Science Faculty',
      teamB: 'Arts Faculty',
      scoreA: 3,
      scoreB: 1,
      userPrediction: 'Win',
      result: 'correct',
      points: 15,
    },
    {
      teamA: 'Engineering',
      teamB: 'Management',
      scoreA: 2,
      scoreB: 2,
      userPrediction: 'Win',
      result: 'wrong',
      points: 0,
    },
  ];

  return (
    <div className="pb-20 px-4 pt-6 max-w-lg mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl mb-2">VC League Predictions</h1>
        <p className="text-gray-600">Make predictions & climb the leaderboard</p>
      </div>

      {/* User Stats */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-5 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-white/20 rounded-lg">
            <Trophy size={24} />
          </div>
          <div>
            <p className="text-indigo-100">Your Rank</p>
            <p className="text-2xl">#{userStats.rank}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-indigo-100 text-sm mb-1">Points</p>
            <p className="text-xl">{userStats.points}</p>
          </div>
          <div>
            <p className="text-indigo-100 text-sm mb-1">Predictions</p>
            <p className="text-xl">{userStats.totalPredictions}</p>
          </div>
          <div>
            <p className="text-indigo-100 text-sm mb-1">Accuracy</p>
            <p className="text-xl">{userStats.accuracy}%</p>
          </div>
        </div>
      </div>

      {/* Upcoming Matches */}
      <div className="mb-6">
        <h2 className="mb-3">Upcoming Matches</h2>
        <div className="space-y-3">
          {matches.map((match) => (
            <div
              key={match.id}
              className="bg-white rounded-xl border border-gray-200 p-4"
            >
              {/* Match Info */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700">{match.teamA}</span>
                  <span className="text-sm text-gray-500 px-3 py-1 bg-gray-100 rounded">vs</span>
                  <span className="text-gray-700">{match.teamB}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{match.date}</span>
                  <span>•</span>
                  <span>{match.venue}</span>
                </div>
              </div>

              {/* Prediction Buttons */}
              <div className="grid grid-cols-3 gap-2">
                <button className="py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors">
                  {match.teamA.split(' ')[0]} Win
                </button>
                <button className="py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors">
                  Draw
                </button>
                <button className="py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors">
                  {match.teamB.split(' ')[0]} Win
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Results */}
      <div className="mb-6">
        <h2 className="mb-3">Your Recent Predictions</h2>
        <div className="space-y-3">
          {recentResults.map((result, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200 p-4"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-gray-700">
                      {result.teamA} {result.scoreA} - {result.scoreB} {result.teamB}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Your prediction: <span className="font-medium">{result.userPrediction}</span>
                  </p>
                </div>
                <div
                  className={`px-3 py-1 rounded-lg flex items-center gap-1 ${
                    result.result === 'correct'
                      ? 'bg-green-50 text-green-700'
                      : 'bg-red-50 text-red-700'
                  }`}
                >
                  {result.result === 'correct' ? (
                    <>
                      <Award size={14} />
                      +{result.points} pts
                    </>
                  ) : (
                    <>Wrong</>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How to Play */}
      <div className="bg-indigo-50 rounded-xl border border-indigo-200 p-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-indigo-100 rounded-lg shrink-0">
            <Target size={20} className="text-indigo-600" />
          </div>
          <div>
            <h3 className="mb-2">How to Earn Points</h3>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Correct prediction: 15 points</li>
              <li>• Predict before match day: +5 bonus</li>
              <li>• 5-game streak: +25 bonus</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

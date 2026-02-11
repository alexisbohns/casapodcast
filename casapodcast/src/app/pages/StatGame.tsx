import { useState } from "react";
import { useParams, Link } from "react-router";
import { statGames } from "../data/mockData";
import { ArrowLeft, BarChart3, BookOpen, CheckCircle2 } from "lucide-react";

export default function StatGame() {
  const { id } = useParams();
  const statGame = statGames.find((s) => s.id === id);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  if (!statGame) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Stat Game Not Found</h2>
        <Link to="/" className="text-purple-600 hover:text-purple-700">
          Go back to home
        </Link>
      </div>
    );
  }

  const handleSubmit = () => {
    if (selectedOption) {
      setHasSubmitted(true);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-purple-600 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      {/* Header */}
      <div className="bg-gradient-to-br from-pink-600 to-purple-600 rounded-xl p-8 text-white mb-8">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-6 h-6" />
          <span className="text-sm font-medium opacity-90">{statGame.category}</span>
        </div>
        <h1 className="text-3xl font-bold mb-4">{statGame.title}</h1>
        <Link
          to={`/episode/${statGame.episodeId}`}
          className="inline-block text-sm text-white/80 hover:text-white"
        >
          From: {statGame.episodeTitle}
        </Link>
      </div>

      {/* Question */}
      <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6">
        <h2 className="font-semibold text-xl text-gray-900 mb-4">The Question</h2>
        <p className="text-lg text-gray-700 leading-relaxed">{statGame.question}</p>
      </div>

      {/* Resources */}
      {statGame.resources.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-5 h-5 text-purple-600" />
            <h3 className="font-semibold text-gray-900">Resources & References</h3>
          </div>
          <ul className="space-y-2">
            {statGame.resources.map((resource, idx) => (
              <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                <span className="text-purple-600 mt-0.5">•</span>
                {resource}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Survey / Results */}
      <div className="bg-white rounded-xl border border-gray-200 p-8">
        {!statGame.isReleased ? (
          // Survey for unreleased episodes
          <>
            <h2 className="font-semibold text-xl text-gray-900 mb-2">
              Make Your Guess
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              The episode hasn't been released yet! Take your best guess and see if you're right when it comes out.
            </p>

            {!hasSubmitted ? (
              <>
                <div className="space-y-3 mb-6">
                  {statGame.surveyOptions.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedOption(option)}
                      className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                        selectedOption === option
                          ? "border-purple-500 bg-purple-50"
                          : "border-gray-200 hover:border-purple-300 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            selectedOption === option
                              ? "border-purple-500 bg-purple-500"
                              : "border-gray-300"
                          }`}
                        >
                          {selectedOption === option && (
                            <div className="w-2 h-2 bg-white rounded-full" />
                          )}
                        </div>
                        <span className="font-medium text-gray-900">{option}</span>
                      </div>
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={!selectedOption}
                  className={`w-full py-3 px-6 rounded-lg font-medium transition-all ${
                    selectedOption
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Submit Your Guess
                </button>
              </>
            ) : (
              <div className="p-6 bg-purple-50 border border-purple-200 rounded-lg text-center">
                <CheckCircle2 className="w-12 h-12 text-purple-600 mx-auto mb-3" />
                <h3 className="font-semibold text-lg text-purple-900 mb-2">
                  Your guess has been recorded!
                </h3>
                <p className="text-sm text-purple-700">
                  You guessed: <span className="font-bold">{selectedOption}</span>
                </p>
                <p className="text-sm text-purple-600 mt-2">
                  Come back after the episode is released to see if you were right!
                </p>
              </div>
            )}
          </>
        ) : (
          // Results for released episodes
          <>
            <h2 className="font-semibold text-xl text-gray-900 mb-2">
              Survey Results
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              Here's what people guessed before the episode was released:
            </p>

            <div className="space-y-4">
              {statGame.results?.map((result, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{result.option}</span>
                    <span className="text-sm font-semibold text-purple-600">
                      {result.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                      style={{ width: `${result.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-800 text-center">
                <span className="font-semibold">Listen to the episode</span> to hear the CASA crew discuss the real answer!
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

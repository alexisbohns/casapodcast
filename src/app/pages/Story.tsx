import { useState } from "react";
import { useParams, Link } from "react-router";
import { stories } from "../data/mockData";
import { ExternalLink, ArrowLeft, ThumbsUp, ThumbsDown, CheckCircle2 } from "lucide-react";

export default function Story() {
  const { id } = useParams();
  const story = stories.find((s) => s.id === id);
  const [hasVoted, setHasVoted] = useState(false);
  const [userVote, setUserVote] = useState<"guilty" | "notGuilty" | null>(null);

  if (!story) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Story Not Found</h2>
        <Link to="/" className="text-purple-600 hover:text-purple-700">
          Go back to home
        </Link>
      </div>
    );
  }

  const handleVote = (vote: "guilty" | "notGuilty") => {
    setUserVote(vote);
    setHasVoted(true);
  };

  const totalVotes = story.votes.guilty + story.votes.notGuilty;
  const guiltyPercentage = totalVotes > 0 ? Math.round((story.votes.guilty / totalVotes) * 100) : 0;
  const notGuiltyPercentage = 100 - guiltyPercentage;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-purple-600 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      {/* Story Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-8 mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{story.title}</h1>

        <div className="flex flex-wrap gap-4 mb-6">
          <a
            href={story.reference}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-purple-600 hover:text-purple-700 font-medium"
          >
            <ExternalLink className="w-4 h-4" />
            View Original on Reddit
          </a>
          <span className="text-gray-300">•</span>
          <Link
            to={`/episode/${story.episodeId}`}
            className="text-sm text-gray-600 hover:text-purple-600 font-medium"
          >
            From: {story.episodeTitle}
          </Link>
        </div>

        <div className="prose prose-sm max-w-none">
          <p className="text-gray-700 leading-relaxed">{story.summary}</p>
        </div>
      </div>

      {/* Listen to Discussion */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h2 className="font-semibold text-lg text-gray-900 mb-4">
          Listen to our discussion
        </h2>
        <div className="flex flex-wrap gap-3">
          {story.platforms.map((platform, idx) => (
            <a
              key={idx}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-purple-100 text-gray-700 hover:text-purple-700 rounded-lg text-sm font-medium transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              {platform.name}
            </a>
          ))}
        </div>
      </div>

      {/* Vote Module */}
      <div className="bg-white rounded-xl border border-gray-200 p-8">
        <h2 className="font-semibold text-xl text-gray-900 mb-2">
          What's your verdict?
        </h2>
        <p className="text-sm text-gray-600 mb-6">
          Cast your vote on whether you think the person in this story is guilty or not guilty.
        </p>

        {!hasVoted ? (
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={() => handleVote("guilty")}
              className="flex flex-col items-center gap-3 p-6 border-2 border-red-200 hover:border-red-500 hover:bg-red-50 rounded-xl transition-all group"
            >
              <ThumbsDown className="w-8 h-8 text-red-500 group-hover:scale-110 transition-transform" />
              <span className="font-semibold text-red-700">Guilty</span>
            </button>
            <button
              onClick={() => handleVote("notGuilty")}
              className="flex flex-col items-center gap-3 p-6 border-2 border-green-200 hover:border-green-500 hover:bg-green-50 rounded-xl transition-all group"
            >
              <ThumbsUp className="w-8 h-8 text-green-500 group-hover:scale-110 transition-transform" />
              <span className="font-semibold text-green-700">Not Guilty</span>
            </button>
          </div>
        ) : (
          <div className="mb-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <div className="flex items-center gap-2 text-purple-700">
              <CheckCircle2 className="w-5 h-5" />
              <span className="font-medium">
                Thanks for voting! You voted:{" "}
                <span className="font-bold">
                  {userVote === "guilty" ? "Guilty" : "Not Guilty"}
                </span>
              </span>
            </div>
          </div>
        )}

        {/* Results */}
        <div>
          <div className="flex items-center justify-between text-sm font-medium mb-3">
            <span className="text-red-600 flex items-center gap-2">
              <ThumbsDown className="w-4 h-4" />
              Guilty: {guiltyPercentage}%
            </span>
            <span className="text-green-600 flex items-center gap-2">
              <ThumbsUp className="w-4 h-4" />
              Not Guilty: {notGuiltyPercentage}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden mb-2">
            <div className="flex h-full">
              <div
                className="bg-red-500 transition-all duration-500"
                style={{ width: `${guiltyPercentage}%` }}
              />
              <div
                className="bg-green-500 transition-all duration-500"
                style={{ width: `${notGuiltyPercentage}%` }}
              />
            </div>
          </div>
          <p className="text-sm text-gray-500 text-center">
            {totalVotes} total votes from our community
          </p>
        </div>
      </div>
    </div>
  );
}

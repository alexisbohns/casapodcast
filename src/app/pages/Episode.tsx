import { useParams, Link } from "react-router";
import { episodes, stories, statGames } from "../data/mockData";
import { ExternalLink, Users, Calendar, ArrowLeft } from "lucide-react";
import { StoryCard } from "../components/StoryCard";
import { StatCard } from "../components/StatCard";

export default function Episode() {
  const { id } = useParams();
  const episode = episodes.find((ep) => ep.id === id);

  if (!episode) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Episode Not Found</h2>
        <Link to="/" className="text-purple-600 hover:text-purple-700">
          Go back to home
        </Link>
      </div>
    );
  }

  const episodeStories = stories.filter((s) => episode.storyIds.includes(s.id));
  const episodeStats = statGames.filter((s) => episode.statGameIds.includes(s.id));

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-purple-600 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      {/* Episode Header */}
      <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl p-8 text-white mb-8">
        <h1 className="text-3xl font-bold mb-4">{episode.title}</h1>
        
        <div className="flex flex-wrap gap-4 mb-4">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            <span className="text-sm">
              {episode.guests.map((g) => g.name).join(", ")}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            <span className="text-sm">
              {new Date(episode.releaseDate).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
        </div>

        <p className="text-white/90 text-sm leading-relaxed">{episode.summary}</p>
      </div>

      {/* Listening Platforms */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
        <h2 className="font-semibold text-lg text-gray-900 mb-4">
          Listen to this episode
        </h2>
        <div className="flex flex-wrap gap-3">
          {episode.platforms.map((platform, idx) => (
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

      {/* Stories */}
      {episodeStories.length > 0 && (
        <div className="mb-8">
          <h2 className="font-semibold text-xl text-gray-900 mb-4">
            Stories discussed in this episode
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {episodeStories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </div>
      )}

      {/* Stat Games */}
      {episodeStats.length > 0 && (
        <div className="mb-8">
          <h2 className="font-semibold text-xl text-gray-900 mb-4">
            Stat games in this episode
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {episodeStats.map((statGame) => (
              <StatCard key={statGame.id} statGame={statGame} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

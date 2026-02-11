import { useState } from "react";
import { episodes, stories, statGames } from "../data/mockData";
import { EpisodeCard } from "../components/EpisodeCard";
import { StoryCard } from "../components/StoryCard";
import { StatCard } from "../components/StatCard";

type FilterType = "episodes" | "stories" | "stats";

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("episodes");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to CASA Podcast
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Four friends debating life topics, analyzing Reddit stories, and guessing social stats about dating and relationships.
        </p>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-8 border-b border-gray-200">
        <button
          onClick={() => setActiveFilter("episodes")}
          className={`px-6 py-3 font-medium text-sm transition-colors relative ${
            activeFilter === "episodes"
              ? "text-purple-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Episodes
          {activeFilter === "episodes" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600" />
          )}
        </button>
        <button
          onClick={() => setActiveFilter("stories")}
          className={`px-6 py-3 font-medium text-sm transition-colors relative ${
            activeFilter === "stories"
              ? "text-purple-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Stories
          {activeFilter === "stories" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600" />
          )}
        </button>
        <button
          onClick={() => setActiveFilter("stats")}
          className={`px-6 py-3 font-medium text-sm transition-colors relative ${
            activeFilter === "stats"
              ? "text-purple-600"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Stats
          {activeFilter === "stats" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-600" />
          )}
        </button>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeFilter === "episodes" &&
          episodes.map((episode) => (
            <EpisodeCard key={episode.id} episode={episode} />
          ))}

        {activeFilter === "stories" &&
          stories.map((story) => <StoryCard key={story.id} story={story} />)}

        {activeFilter === "stats" &&
          statGames.map((statGame) => (
            <StatCard key={statGame.id} statGame={statGame} />
          ))}
      </div>
    </div>
  );
}

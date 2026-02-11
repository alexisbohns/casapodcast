import { Link } from "react-router";
import { Episode, stories, statGames } from "../data/mockData";
import { ExternalLink, Users, BookOpen, BarChart3 } from "lucide-react";

interface EpisodeCardProps {
  episode: Episode;
}

export function EpisodeCard({ episode }: EpisodeCardProps) {
  const episodeStories = stories.filter(s => episode.storyIds.includes(s.id));
  const episodeStats = statGames.filter(s => episode.statGameIds.includes(s.id));

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <Link to={`/episode/${episode.id}`}>
        <h3 className="font-semibold text-lg text-gray-900 mb-2 hover:text-purple-600 transition-colors">
          {episode.title}
        </h3>
      </Link>
      
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
        <Users className="w-4 h-4" />
        <span>{episode.guests.map(g => g.name).join(", ")}</span>
      </div>

      <p className="text-sm text-gray-600 mb-4 line-clamp-3">
        {episode.summary}
      </p>

      <div className="space-y-3 mb-4">
        {episodeStories.length > 0 && (
          <div className="flex items-start gap-2 text-sm">
            <BookOpen className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
            <div>
              <span className="text-gray-700 font-medium">Stories: </span>
              <span className="text-gray-600">
                {episodeStories.map(s => s.title).join(", ")}
              </span>
            </div>
          </div>
        )}

        {episodeStats.length > 0 && (
          <div className="flex items-start gap-2 text-sm">
            <BarChart3 className="w-4 h-4 text-pink-600 mt-0.5 flex-shrink-0" />
            <div>
              <span className="text-gray-700 font-medium">Stats: </span>
              <span className="text-gray-600">
                {episodeStats.map(s => s.title).join(", ")}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
        {episode.platforms.map((platform, idx) => (
          <a
            key={idx}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 bg-gray-100 hover:bg-purple-100 text-gray-700 hover:text-purple-700 rounded-full text-xs font-medium transition-colors"
          >
            <ExternalLink className="w-3 h-3" />
            {platform.name}
          </a>
        ))}
      </div>
    </div>
  );
}

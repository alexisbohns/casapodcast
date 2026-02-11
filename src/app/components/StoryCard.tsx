import { Link } from "react-router";
import { Story } from "../data/mockData";
import { ExternalLink, ThumbsUp, ThumbsDown } from "lucide-react";

interface StoryCardProps {
  story: Story;
}

export function StoryCard({ story }: StoryCardProps) {
  const totalVotes = story.votes.guilty + story.votes.notGuilty;
  const guiltyPercentage = totalVotes > 0 ? Math.round((story.votes.guilty / totalVotes) * 100) : 0;
  const notGuiltyPercentage = 100 - guiltyPercentage;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <Link to={`/story/${story.id}`}>
        <h3 className="font-semibold text-lg text-gray-900 mb-2 hover:text-purple-600 transition-colors">
          {story.title}
        </h3>
      </Link>

      <div className="flex items-center gap-2 mb-3">
        <a
          href={story.reference}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-purple-600 hover:text-purple-700 font-medium"
        >
          <ExternalLink className="w-3 h-3" />
          View on Reddit
        </a>
        <span className="text-gray-300">•</span>
        <Link
          to={`/episode/${story.episodeId}`}
          className="text-xs text-gray-600 hover:text-purple-600"
        >
          {story.episodeTitle}
        </Link>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between text-xs font-medium mb-2">
          <span className="text-red-600 flex items-center gap-1">
            <ThumbsDown className="w-3 h-3" />
            Guilty: {guiltyPercentage}%
          </span>
          <span className="text-green-600 flex items-center gap-1">
            <ThumbsUp className="w-3 h-3" />
            Not Guilty: {notGuiltyPercentage}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div className="flex h-full">
            <div
              className="bg-red-500"
              style={{ width: `${guiltyPercentage}%` }}
            />
            <div
              className="bg-green-500"
              style={{ width: `${notGuiltyPercentage}%` }}
            />
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-1 text-center">
          {totalVotes} total votes
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {story.platforms.slice(0, 2).map((platform, idx) => (
          <a
            key={idx}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 hover:bg-purple-100 text-gray-700 hover:text-purple-700 rounded text-xs font-medium transition-colors"
          >
            <ExternalLink className="w-3 h-3" />
            {platform.name}
          </a>
        ))}
      </div>
    </div>
  );
}

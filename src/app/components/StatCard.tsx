import { Link } from "react-router";
import { StatGame } from "../data/mockData";
import { BarChart3, Lock, CheckCircle2 } from "lucide-react";

interface StatCardProps {
  statGame: StatGame;
}

export function StatCard({ statGame }: StatCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <Link to={`/stat/${statGame.id}`}>
          <h3 className="font-semibold text-lg text-gray-900 hover:text-purple-600 transition-colors">
            {statGame.title}
          </h3>
        </Link>
        <div className="flex-shrink-0">
          {statGame.isReleased ? (
            <div className="flex items-center gap-1 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
              <CheckCircle2 className="w-3 h-3" />
              Released
            </div>
          ) : (
            <div className="flex items-center gap-1 text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
              <Lock className="w-3 h-3" />
              Upcoming
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <BarChart3 className="w-4 h-4 text-pink-600" />
        <span className="text-sm font-medium text-gray-700">{statGame.category}</span>
        <span className="text-gray-300">•</span>
        <Link
          to={`/episode/${statGame.episodeId}`}
          className="text-sm text-gray-600 hover:text-purple-600"
        >
          {statGame.episodeTitle}
        </Link>
      </div>

      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
        {statGame.question}
      </p>

      <Link
        to={`/stat/${statGame.id}`}
        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg text-sm font-medium hover:from-purple-700 hover:to-pink-700 transition-all"
      >
        {statGame.isReleased ? "View Results" : "Make Your Guess"}
      </Link>
    </div>
  );
}

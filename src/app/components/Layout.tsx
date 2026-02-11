import { Link, Outlet, useLocation } from "react-router";
import { Headphones } from "lucide-react";

export function Layout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-2 rounded-lg">
                <Headphones className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-xl text-gray-900">CASA</h1>
                <p className="text-xs text-gray-500">Podcast</p>
              </div>
            </Link>
            
            <nav className="flex gap-6">
              <Link 
                to="/" 
                className={`text-sm font-medium transition-colors hover:text-purple-600 ${
                  location.pathname === "/" ? "text-purple-600" : "text-gray-600"
                }`}
              >
                Home
              </Link>
              <Link 
                to="/submit" 
                className={`text-sm font-medium transition-colors hover:text-purple-600 ${
                  location.pathname === "/submit" ? "text-purple-600" : "text-gray-600"
                }`}
              >
                Submit a Story
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500 text-sm">
            <p>&copy; 2026 CASA Podcast. All rights reserved.</p>
            <p className="mt-2">
              A podcast about life, dating, and relationships with four friends.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

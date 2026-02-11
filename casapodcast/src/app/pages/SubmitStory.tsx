import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Send, CheckCircle2 } from "lucide-react";

export default function SubmitStory() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    storyTitle: "",
    storyUrl: "",
    storySummary: "",
    whyInteresting: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a backend
    setIsSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Thank You for Your Submission!
          </h2>
          <p className="text-gray-600 mb-8">
            We've received your story suggestion. Our team will review it and if
            selected, it will be discussed in an upcoming episode. By submitting,
            you agree that we may discuss and share your story on our podcast and
            website.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/"
              className="px-6 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors"
            >
              Back to Home
            </Link>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  name: "",
                  email: "",
                  storyTitle: "",
                  storyUrl: "",
                  storySummary: "",
                  whyInteresting: "",
                });
              }}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
            >
              Submit Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-purple-600 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Home
      </Link>

      <div className="bg-white rounded-xl border border-gray-200 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Submit a Story
        </h1>
        <p className="text-gray-600 mb-8">
          Found an interesting Reddit story or relationship dilemma? Share it with
          us! If we select your submission, we'll discuss it live on the podcast
          and post it on our website.
        </p>

        <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-8">
          <p className="text-sm text-purple-800">
            <span className="font-semibold">Important:</span> By submitting a story,
            you agree that it may be discussed on our podcast and shared publicly on
            our website and social media channels.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Your Name (Optional)
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="How should we credit you?"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Your Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="We'll notify you if we use your story"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <div>
            <label htmlFor="storyTitle" className="block text-sm font-medium text-gray-700 mb-2">
              Story Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="storyTitle"
              name="storyTitle"
              value={formData.storyTitle}
              onChange={handleChange}
              required
              placeholder="Give your story a catchy title"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          <div>
            <label htmlFor="storyUrl" className="block text-sm font-medium text-gray-700 mb-2">
              Story Link <span className="text-red-500">*</span>
            </label>
            <input
              type="url"
              id="storyUrl"
              name="storyUrl"
              value={formData.storyUrl}
              onChange={handleChange}
              required
              placeholder="https://reddit.com/r/..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all"
            />
            <p className="text-xs text-gray-500 mt-1">
              Please provide a link to the original source (Reddit, blog post, etc.)
            </p>
          </div>

          <div>
            <label htmlFor="storySummary" className="block text-sm font-medium text-gray-700 mb-2">
              Story Summary <span className="text-red-500">*</span>
            </label>
            <textarea
              id="storySummary"
              name="storySummary"
              value={formData.storySummary}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Summarize the story in a few sentences..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all resize-none"
            />
          </div>

          <div>
            <label htmlFor="whyInteresting" className="block text-sm font-medium text-gray-700 mb-2">
              Why is this interesting? <span className="text-red-500">*</span>
            </label>
            <textarea
              id="whyInteresting"
              name="whyInteresting"
              value={formData.whyInteresting}
              onChange={handleChange}
              required
              rows={4}
              placeholder="What makes this story worth discussing? What relationship questions does it raise?"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all"
          >
            <Send className="w-5 h-5" />
            Submit Story
          </button>
        </form>
      </div>
    </div>
  );
}

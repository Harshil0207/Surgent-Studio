import React from 'react';

const NewsPages = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white px-4 py-16">
      <h1 className="text-5xl font-black mb-6 tracking-tight">Latest News</h1>
      <p className="max-w-2xl text-center text-lg mb-10 text-white/80">
        Stay up to date with the latest news and updates from Surgent Studios. Check back here for announcements, project launches, and more!
      </p>
      <div className="w-full max-w-2xl bg-white/5 rounded-2xl p-8 shadow-lg backdrop-blur-md flex flex-col items-center">
        <span className="text-white/60 text-lg">No news articles yet. Please check back soon!</span>
      </div>
    </div>
  );
};

export default NewsPages; 
// src/app/page.tsx

"use client";

import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      {/* Hero Section */}
      <section className="text-center max-w-2xl">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Explore Global Markets
        </h1>
        <p className="text-lg text-gray-600 mb-6">
          Stay updated with the latest trends, stock exchange insights, and
          financial opportunities in world markets.
        </p>
      </section>

      {/* Markets Cards Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-8">
        {/* Market Card 1 */}
        <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-gray-800">Stock Market</h2>
          <p className="text-gray-600 mt-2">
            Track stock prices, shares, and company performances worldwide.
          </p>
          <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700">
            Learn More
          </button>
        </div>

        {/* Market Card 2 */}
        <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-gray-800">Real Estate Market</h2>
          <p className="text-gray-600 mt-2">
            Discover property values, housing demand, and investment trends.
          </p>
          <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700">
            Learn More
          </button>
        </div>

        {/* Market Card 3 */}
        <div className="bg-white shadow-md rounded-2xl p-6 hover:shadow-lg transition">
          <h2 className="text-xl font-semibold text-gray-800">Crypto Market</h2>
          <p className="text-gray-600 mt-2">
            Follow the latest updates in Bitcoin, Ethereum, and altcoins.
          </p>
          <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700">
            Learn More
          </button>
        </div>
      </section>
    </main>
  );
};

export default Home;

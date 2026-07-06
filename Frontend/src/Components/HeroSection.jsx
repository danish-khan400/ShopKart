import React from "react";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section
      className="h-[550px] rounded-2xl overflow-hidden bg-cover bg-center flex items-center"
      style={{
        backgroundImage: "url('/images/hero-banner.png')",
      }}
    >
      <div className="w-full h-full flex items-center">
        <div className="max-w-7xl mx-auto px-10 w-full">
          <div className="max-w-xl">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Your One-Stop
              <br />
              Electronic Market
            </h1>

            <p className="text-gray-600 text-lg mt-6">
              Welcome to e-shop, a place where you can buy
              everything about electronics. Sale every day!
            </p>

            <Link
              to="/shop"
              className="inline-block mt-8 bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold transition"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
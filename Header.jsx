import React from "react";
import Card from "./Card";
import TodoContainer from "./TodoContainer";

function Header({ username }) {
  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8">
      <div className="bg-white rounded-xl p-6 md:p-10 shadow-lg shadow-indigo-500/20">

        {/* Greeting Section */}
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-2xl md:text-3xl font-bold">
            Hello {username || "User"} 👋
          </h1>
          <p className="text-gray-600 mt-2">
            I help you manage your activities
          </p>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card
            bgcolor="bg-green-400"
            title="33"
            subtitle="Attavanaipudur"
          />
          <Card
            bgcolor="bg-pink-400"
            title="March"
            subtitle="07/03/2026"
          />
          <Card
            bgcolor="bg-orange-400"
            title="Built Using"
            subtitle="React"
          />
        </div>

        {/* Todo Section */}
        <TodoContainer />

      </div>
    </div>
  );
}

export default Header;
import React from "react";
import Board from "./pages/Board";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
        Kanban Board
      </h1>
      <Board />
    </div>
  );
}

export default App;

import React from "react";
import Board from "./pages/Board";
import { Trello } from "lucide-react";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <div className="app-wrapper">
        <div className="app-header">
          <Trello size={48} className="header-icon" />
          <h1 className="app-title">OrgaFlow</h1>
        </div>
        <Board />
      </div>
    </div>
  );
}

export default App;
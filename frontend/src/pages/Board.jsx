import React, { useState } from "react";
import Column from "../components/Column";

const initialData = {
  todo: [],
  inProgress: [],
  done: [],
};

export default function Board() {
  const [tasks, setTasks] = useState(initialData);

  const addTask = (column, task) => {
    setTasks((prev) => ({
      ...prev,
      [column]: [...prev[column], task],
    }));
  };

  const moveTask = (from, to, index) => {
    const task = tasks[from][index];
    setTasks((prev) => {
      const updated = { ...prev };
      updated[from] = prev[from].filter((_, i) => i !== index);
      updated[to] = [...prev[to], task];
      return updated;
    });
  };

  const deleteTask = (column, index) => {
    setTasks((prev) => ({
      ...prev,
      [column]: prev[column].filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Column title="A Fazer" columnKey="todo" tasks={tasks.todo} onAdd={addTask} onMove={moveTask} onDelete={deleteTask} />
      <Column title="Em Progresso" columnKey="inProgress" tasks={tasks.inProgress} onAdd={addTask} onMove={moveTask} onDelete={deleteTask} />
      <Column title="Concluídas" columnKey="done" tasks={tasks.done} onAdd={addTask} onMove={moveTask} onDelete={deleteTask} />
    </div>
  );
}

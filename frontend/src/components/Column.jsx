import React, { useState } from "react";
import TaskCard from "./TaskCard";
import TaskForm from "./TaskForm";

export default function Column({ title, columnKey, tasks, onAdd, onMove, onDelete }) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h2 className="text-xl font-semibold mb-3 text-gray-700">{title}</h2>

      <button
        onClick={() => setShowForm(!showForm)}
        className="bg-blue-500 text-white px-3 py-1 rounded mb-3 hover:bg-blue-600 transition"
      >
        + Adicionar
      </button>

      {showForm && (
        <TaskForm
          onAdd={(task) => {
            onAdd(columnKey, task);
            setShowForm(false);
          }}
        />
      )}

      <div className="space-y-3">
        {tasks.map((task, index) => (
          <TaskCard
            key={index}
            task={task}
            onDelete={() => onDelete(columnKey, index)}
            onMoveLeft={() => {
              if (columnKey === "inProgress") onMove("inProgress", "todo", index);
              if (columnKey === "done") onMove("done", "inProgress", index);
            }}
            onMoveRight={() => {
              if (columnKey === "todo") onMove("todo", "inProgress", index);
              if (columnKey === "inProgress") onMove("inProgress", "done", index);
            }}
          />
        ))}
      </div>
    </div>
  );
}

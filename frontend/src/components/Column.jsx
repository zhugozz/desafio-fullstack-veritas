import React, { useState } from "react";
import TaskCard from "./TaskCard";
import TaskForm from "./TaskForm";

export default function Column({ 
  title, 
  columnKey, 
  tasks, 
  onAdd, 
  onMove, 
  onDelete, 
  onEdit,
  onDragStart,
  onDragOver,
  onDrop
}) {
  const [showForm, setShowForm] = useState(false);
  const [isDraggedOver, setIsDraggedOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault(); 
    setIsDraggedOver(true);
    if (onDragOver) onDragOver(e);
  };

  const handleDragLeave = () => {
    setIsDraggedOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDraggedOver(false);
    if (onDrop) onDrop(columnKey);
  };

  return (
    <div 
      className={`column ${isDraggedOver ? 'drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="column-header">
        <h2 className="column-title">{title}</h2>
        <span className="task-count">{tasks.length}</span>
      </div>

      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="add-task-btn"
        >
          + Adicionar Tarefa
        </button>
      )}

      {showForm && (
        <TaskForm
          onAdd={(task) => {
            onAdd(columnKey, task);
            setShowForm(false);
          }}
          onCancel={() => setShowForm(false)}
        />
      )}

      <div className="tasks-list">
        {tasks.length === 0 ? (
          <div className="empty-state">
            <p>Nenhuma tarefa</p>
            {isDraggedOver && (
              <p className="empty-state-drop"> Solte aqui</p>
            )}
          </div>
        ) : (
          tasks.map((task, index) => (
            <TaskCard
              key={task.id}
              task={task}
              columnKey={columnKey}
              index={index}
              onDelete={() => onDelete(columnKey, index)}
              onEdit={(updatedTask) => onEdit(columnKey, index, updatedTask)}
              onDragStart={onDragStart}
              onMoveLeft={
                columnKey !== "todo"
                  ? () => {
                      if (columnKey === "inprogress") onMove("inprogress", "todo", index);
                      if (columnKey === "done") onMove("done", "inprogress", index);
                    }
                  : null
              }
              onMoveRight={
                columnKey !== "done"
                  ? () => {
                      if (columnKey === "todo") onMove("todo", "inprogress", index);
                      if (columnKey === "inprogress") onMove("inprogress", "done", index);
                    }
                  : null
              }
            />
          ))
        )}
      </div>
    </div>
  );
}
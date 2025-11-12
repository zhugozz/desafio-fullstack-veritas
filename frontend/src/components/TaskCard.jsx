import React, { useState } from "react";
import { Trash2, ArrowLeft, ArrowRight, Edit2, X, Check, GripVertical } from "lucide-react";

export default function TaskCard({ 
  task, 
  columnKey,
  index,
  onDelete, 
  onMoveLeft, 
  onMoveRight, 
  onEdit,
  onDragStart
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");

  const handleSave = () => {
    if (!editTitle.trim()) {
      setError("O título é obrigatório");
      return;
    }
    onEdit({ title: editTitle, description: editDescription });
    setIsEditing(false);
    setError("");
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setIsEditing(false);
    setError("");
  };

  const handleDragStart = (e) => {
    setIsDragging(true);
    if (onDragStart) onDragStart(columnKey, index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  if (isEditing) {
    return (
      <div className="task-form">
        {error && (
          <div className="form-error">
            {error}
          </div>
        )}
        <input
          type="text"
          placeholder="Título da tarefa *"
          value={editTitle}
          onChange={(e) => {
            setEditTitle(e.target.value);
            setError("");
          }}
          onKeyPress={(e) => e.key === "Enter" && handleSave()}
          autoFocus
        />
        <textarea
          placeholder="Descrição (opcional)"
          value={editDescription}
          onChange={(e) => setEditDescription(e.target.value)}
          rows="2"
        />
        <div className="form-buttons">
          <button onClick={handleSave} className="btn-submit">
            <Check size={16} /> Salvar
          </button>
          <button onClick={handleCancel} className="btn-cancel">
            <X size={16} /> Cancelar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`task-card ${isDragging ? 'dragging' : ''}`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="task-card-content">
        <div className="drag-handle">
          <GripVertical size={18} />
        </div>
        <div className="task-info">
          <h3 className="task-title">{task.title}</h3>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
        </div>
      </div>

      <div className="task-actions">
        <div className="action-group">
          {columnKey !== "todo" && (
            <button
              onClick={onMoveLeft}
              className="icon-btn move"
              title="Mover para esquerda"
            >
              <ArrowLeft size={18} />
            </button>
          )}
          {columnKey !== "done" && (
            <button
              onClick={onMoveRight}
              className="icon-btn move"
              title="Mover para direita"
            >
              <ArrowRight size={18} />
            </button>
          )}
        </div>
        <div className="action-group">
          <button
            onClick={() => setIsEditing(true)}
            className="icon-btn edit"
            title="Editar tarefa"
          >
            <Edit2 size={18} />
          </button>
          <button
            onClick={onDelete}
            className="icon-btn delete"
            title="Excluir tarefa"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
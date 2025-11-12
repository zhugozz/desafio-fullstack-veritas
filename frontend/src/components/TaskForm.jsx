import React, { useState } from "react";

export default function TaskForm({ onAdd, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!title.trim()) {
      setError("O título é obrigatório");
      return;
    }
    onAdd({ title: title.trim(), description: description.trim() });
    setTitle("");
    setDescription("");
    setError("");
  };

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
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          setError("");
        }}
        onKeyPress={(e) => e.key === "Enter" && handleSubmit()}
        autoFocus
      />
      <textarea
        placeholder="Descrição (opcional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows="2"
      />
      <div className="form-buttons">
        <button onClick={handleSubmit} className="btn-submit">
          Adicionar Tarefa
        </button>
        <button onClick={onCancel} className="btn-cancel">
          Cancelar
        </button>
      </div>
    </div>
  );
}
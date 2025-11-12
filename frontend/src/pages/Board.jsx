import React, { useState, useEffect } from "react";
import Column from "../components/Column";
import { api } from "../services/api";

export default function Board() {
  const [tasks, setTasks] = useState({ todo: [], inprogress: [], done: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState(null);
  const [draggedTask, setDraggedTask] = useState(null);

  // Carregar tarefas da API
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/tasks');
        
        // Organizar tarefas por status/coluna
        const organizedTasks = {
          todo: data.filter(t => t.status === 'todo'),
          inprogress: data.filter(t => t.status === 'inprogress'),
          done: data.filter(t => t.status === 'done')
        };
        
        setTasks(organizedTasks);
        setError(null);
      } catch (err) {
        setError('Erro ao carregar tarefas');
        showNotification('Erro ao carregar tarefas', 'error');
      } finally {
        setLoading(false);
      }
    };
    
    fetchTasks();
  }, []);

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Adicionar tarefa
  const addTask = async (column, task) => {
    try {
      const newTask = { 
        ...task, 
        status: column,
        createdAt: new Date().toISOString()
      };
      
      const { data } = await api.post('/tasks', newTask);
      
      setTasks(prev => ({
        ...prev,
        [column]: [...prev[column], data]
      }));
      
      showNotification("Tarefa adicionada com sucesso!");
    } catch (err) {
      showNotification("Erro ao adicionar tarefa", "error");
      console.error(err);
    }
  };

  // Editar tarefa
  const editTask = async (column, index, updatedTask) => {
    const task = tasks[column][index];
    
    try {
      const taskToUpdate = {
        ...task,
        ...updatedTask
      };
      
      await api.put(`/tasks/${task.id}`, taskToUpdate);
      
      setTasks(prev => {
        const updated = { ...prev };
        updated[column][index] = taskToUpdate;
        return updated;
      });
      
      showNotification("Tarefa atualizada com sucesso!");
    } catch (err) {
      showNotification("Erro ao atualizar tarefa", "error");
      console.error(err);
    }
  };

  // Mover tarefa entre colunas
  const moveTask = async (from, to, index) => {
    const task = tasks[from][index];
    
    try {
      const updatedTask = {
        ...task,
        status: to
      };
      
      await api.put(`/tasks/${task.id}`, updatedTask);
      
      setTasks(prev => {
        const updated = { ...prev };
        updated[from] = prev[from].filter((_, i) => i !== index);
        updated[to] = [...prev[to], updatedTask];
        return updated;
      });
      
      showNotification("Tarefa movida com sucesso!");
    } catch (err) {
      showNotification("Erro ao mover tarefa", "error");
      console.error(err);
    }
  };

  // Deletar tarefa
  const deleteTask = async (column, index) => {
    const task = tasks[column][index];
    
    if (!window.confirm("Tem certeza que deseja excluir esta tarefa?")) {
      return;
    }
    
    try {
      await api.delete(`/tasks/${task.id}`);
      
      setTasks(prev => ({
        ...prev,
        [column]: prev[column].filter((_, i) => i !== index)
      }));
      
      showNotification("Tarefa excluída com sucesso!");
    } catch (err) {
      showNotification("Erro ao excluir tarefa", "error");
      console.error(err);
    }
  };

  // Drag and Drop handlers
  const handleDragStart = (columnKey, index) => {
    setDraggedTask({ columnKey, index });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (targetColumn) => {
    if (!draggedTask) return;
    
    const { columnKey: sourceColumn, index } = draggedTask;
    
    if (sourceColumn !== targetColumn) {
      moveTask(sourceColumn, targetColumn, index);
    }
    
    setDraggedTask(null);
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex flex-col justify-center items-center min-h-[400px] gap-4">
        <div className="text-red-500 text-xl font-semibold">❌ {error}</div>
        <button 
          onClick={() => window.location.reload()}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Tentar Novamente
        </button>
      </div>
    );
  }

  return (
    <>
      {notification && (
        <div
          className={`fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 animate-slideIn ${
            notification.type === "error"
              ? "bg-red-500 text-white"
              : "bg-green-500 text-white"
          }`}
        >
          {notification.message}
        </div>
      )}

      <div className="board-grid">
        <Column
          title="A Fazer"
          columnKey="todo"
          tasks={tasks.todo}
          onAdd={addTask}
          onMove={moveTask}
          onDelete={deleteTask}
          onEdit={editTask}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          isDragging={draggedTask?.columnKey === "todo"}
        />
        <Column
          title="Em Progresso"
          columnKey="inprogress"
          tasks={tasks.inprogress}
          onAdd={addTask}
          onMove={moveTask}
          onDelete={deleteTask}
          onEdit={editTask}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          isDragging={draggedTask?.columnKey === "inprogress"}
        />
        <Column
          title="Concluídas"
          columnKey="done"
          tasks={tasks.done}
          onAdd={addTask}
          onMove={moveTask}
          onDelete={deleteTask}
          onEdit={editTask}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          isDragging={draggedTask?.columnKey === "done"}
        />
      </div>
    </>
  );
}
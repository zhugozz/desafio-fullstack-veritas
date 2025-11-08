import React from "react";
import { Trash2, ArrowLeft, ArrowRight } from "lucide-react";

export default function TaskCard({ task, onDelete, onMoveLeft, onMoveRight }) {
  return (
    <div className="border p-3 rounded shadow-sm bg-gray-50">
      <h3 className="font-semibold">{task.title}</h3>
      {task.description && <p className="text-sm text-gray-600">{task.description}</p>}

      <div className="flex justify-between mt-2">
        {onMoveLeft && (
          <button onClick={onMoveLeft} className="text-blue-500 hover:text-blue-700">
            <ArrowLeft size={18} />
          </button>
        )}
        <button onClick={onDelete} className="text-red-500 hover:text-red-700">
          <Trash2 size={18} />
        </button>
        {onMoveRight && (
          <button onClick={onMoveRight} className="text-blue-500 hover:text-blue-700">
            <ArrowRight size={18} />
          </button>
        )}
      </div>
    </div>
  );
}

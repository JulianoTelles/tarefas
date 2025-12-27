import { ChevronRight, TrashIcon } from "lucide-react";

function Tasks({ tasks, onTaskClick, onDeleteTaskClick }) {
  return (
    // CORREÇÃO: Ajustado para bg-slate-200 para combinar com o AddTask
    <ul className="space-y-4 bg-slate-200 rounded-md shadow p-6">
      {tasks.map((task) => (
        <li key={task.id} className="flex gap-2">
          <button
            onClick={() => onTaskClick(task.id)}
            // CORREÇÃO: Fundo cinza suave e texto escuro (slate-800) para leitura clara
            className={`bg-slate-100 text-left w-full p-3 rounded-md flex flex-col transition-all hover:bg-white border border-slate-300 ${
              task.isCompleted ? "opacity-50" : ""
            }`}
          >
            <span
              className={`font-bold text-slate-800 text-lg ${
                task.isCompleted && "line-through"
              }`}
            >
              {task.title}
            </span>
            <span className="text-sm text-slate-600 mt-1">
              {task.description}
            </span>
          </button>

          <button className="bg-slate-100 border border-slate-300 p-2 rounded-md text-slate-600 hover:bg-white">
            <ChevronRight />
          </button>

          <button
            onClick={() => onDeleteTaskClick(task.id)}
            className="bg-slate-100 border border-slate-300 p-2 rounded-md text-slate-600 hover:text-red-600 hover:bg-red-50"
          >
            <TrashIcon size={20} />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;

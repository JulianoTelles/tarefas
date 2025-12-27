import { useState } from "react";

function AddTask({ onAddTaskSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
      <input
        type="text"
        placeholder="Título da tarefa"
        className="border border-slate-300 px-4 py-2 rounded-md text-slate-900 bg-white outline-none"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <input
        type="text"
        placeholder="Digite a descrição da tarefa"
        className="border border-slate-300 px-4 py-2 rounded-md text-slate-900 bg-white outline-none"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />
      {/* Botão com cores fixas para evitar o erro de ficar em branco */}
      <button
        type="button"
        onClick={() => {
          if (!title.trim() || !description.trim())
            return alert("Preencha o título e a descrição!");
          onAddTaskSubmit(title, description);
          setTitle("");
          setDescription("");
        }}
        className="bg-slate-500 text- px-4 py-2 rounded-md font-bold hover:bg-slate-600 transition-all border-none"
      >
        Adicionar
      </button>
    </div>
  );
}

export default AddTask;

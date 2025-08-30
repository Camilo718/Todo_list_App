
import { useState } from "react"; 
import TodoItem from "./Todoitem"; 
export default function App() {

		const [tareas, setTareas] = useState([]);
		const [input, setInput] = useState("");
		const [editando, setEditando] = useState(null); 
		const [nuevoNombre, setNuevoNombre] = useState("");

		const agregarTarea = () => { 
			if (input.trim()) { 
				setTareas([...tareas, { id: Date.now(), text: input.trim(), completed: false }]); 
			}
			setInput("");
		};

		const toggleCompleted = (id) => {
			setTareas(
				tareas.map((tarea) => 
					tarea.id === id ? { ...tarea, completed: !tarea.completed } : tarea 
				)
			);
		};

		const eliminarTarea = (id) => { 
			setTareas(tareas.filter((tarea) => tarea.id !== id));
		};

		const abrirEditar = (tarea) => { 
			setEditando(tarea.id); 
			setNuevoNombre(tarea.text); 
		};

		const guardarEdicion = () => { 
			setTareas(tareas.map((tarea) => tarea.id === editando ? { ...tarea, text: nuevoNombre } : tarea)); 
			setEditando(null); 
			setNuevoNombre(""); 
		};

		const cancelarEdicion = () => { 
			setEditando(null);
			setNuevoNombre(""); 
		};

			return (
				<div className="max-w-md mx-auto mt-10"> 
					<h1 className="text-2xl font-bold text-center">Todo List App</h1> 
					<div className="flex items-baseline gap-2 mb-4"> 
						<input value={input} type="text"  placeholder = "Agregar nueva tarea" className = " flex-1 p1 border border-gray-300 p-2 rounded" onChange={(e) => setInput(e.target.value)} /> {/* Input para nueva tarea */}
						<button 
						className="bg-blue-500 text-white px-4 py-2 mt-5 rounded" 
						onClick={agregarTarea}
						>
							Agregar
						</button> 
					</div>
					<div className="space-y-3"> 
						{tareas.map((tarea) => (
							<TodoItem 
								key={tarea.id}
								tarea={tarea} 
								toggleCompleted={toggleCompleted} 
								onEditar={() => abrirEditar(tarea)}
								onEliminar={() => eliminarTarea(tarea.id)} 
							/>
						))}
					</div>

					{editando !== null && (
						<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50"> 
							<div className="bg-white p-6 rounded shadow-md w-80"> 
								<h2 className="text-lg font-bold mb-4">Editar tarea</h2> 
								<input
									className="w-full border border-gray-300 p-2 rounded mb-4"
									value={nuevoNombre}
									onChange={e => setNuevoNombre(e.target.value)}
									autoFocus
								/>
								<div className="flex justify-end gap-2">
									<button className="px-4 py-2 bg-gray-300 rounded" onClick={cancelarEdicion}>Cancelar</button> 
									<button className="px-4 py-2 bg-blue-500 text-white rounded" onClick={guardarEdicion}>Guardar</button> 
								</div>
							</div>
						</div>
					)}
				</div>
			);
}

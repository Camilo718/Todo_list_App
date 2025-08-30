import PropTypes from 'prop-types';

export default function TodoItem({ tarea, toggleCompleted, onEditar, onEliminar }) {
    return (
        <div className="flex justify-between gap-5 p-3 bg-white shadow-sm rounded">
            <span className={tarea.completed ? 'line-through text-gray-400' : 'text-black'}>{tarea.text}</span>
            <div className="flex items-center gap-2">
                <input className="form-checkbox h-5 w-5 text-blue-600" type="checkbox" checked={tarea.completed} onChange={() => toggleCompleted(tarea.id)} />
                <button className="px-4 py-2 bg-blue-400 text-white rounded hover:bg-blue-500 transition-colors" onClick={onEditar}>Editar</button>
                <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors" onClick={onEliminar}>Eliminar</button>
            </div>
        </div>
    )
}

TodoItem.propTypes = {
    tarea: PropTypes.shape({
        id: PropTypes.number.isRequired,
        text: PropTypes.string.isRequired,
        completed: PropTypes.bool.isRequired,
    }).isRequired,
    toggleCompleted: PropTypes.func.isRequired,
    onEditar: PropTypes.func.isRequired,
    onEliminar: PropTypes.func.isRequired,
};

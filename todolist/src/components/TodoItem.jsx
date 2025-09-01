import { faCheck, faPencil, faTrash, faTrashCan } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react'

const TodoItem = ({ task, deleteTask, toggleCompleted, updateTask }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.text);

    const handleSave = () => {
        if (editText.trim()) {
            updateTask(task.id, editText.trim());
            setIsEditing(false);
        }
    }

    const handleChange = () => {
        toggleCompleted(task.id);
    }

    return (
        <li className="flex justify-between items-center bg-gray-50 mb-2 px-4 py-2 rounded hover:bg-gray-100">
            <div className="flex items-center gap-3">
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={handleChange}
                    className="w-4 h-4"
                />
                {isEditing ? (
                    <input
                        type='text'
                        value={editText}
                        onChange={e => setEditText(e.target.value)}
                        className="flex-1 border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                ) : (
                    <p className={`${task.completed ? 'line-through text-gray-400' : ''}`}>
                        {task.text}
                    </p>
                )}
            </div>

            <div className="flex gap-1 ml-6">
                {isEditing ? (
                    <button
                        onClick={handleSave}
                        className="text-green-500 hover:text-green-700"
                    >
                        <FontAwesomeIcon icon={faCheck} />
                    </button>
                ) : (
                    <button
                        onClick={() => setIsEditing(true)}
                        className="text-pink-900 hover:text-pink-950"
                    >
                        <FontAwesomeIcon icon={faPencil} />
                    </button>
                )}
                <button
                    onClick={() => deleteTask(task.id)}
                    className="text-purple-900 hover:text-purple-950 font-bold">
                    <FontAwesomeIcon icon={faTrashCan} />
                </button>
            </div>

        </li>
    )
}

export default TodoItem;

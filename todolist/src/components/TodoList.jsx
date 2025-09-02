import React, { useEffect, useState } from 'react'
import TodoItem from './TodoItem';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faListCheck, faPlus } from '@fortawesome/free-solid-svg-icons';

const TodoList = () => {
    const [tasks, setTasks] = useState([
        { id: 1, text: "Doctor Appointment", completed: true },
        { id: 2, text: "School Meeting", completed: false }
    ]);

    const [newTaskText, setNewTaskText] = useState('');
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        const storedTask = localStorage.getItem("tasks");
        if(storedTask){
            setTasks(JSON.parse(storedTask));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (text) => {
        if (!text.trim()) return;

        const newTask = {
            id: Date.now(),
            text,
            completed: false
        };

        setTasks([...tasks, newTask]);
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    const updateTask = (id, newText) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, text: newText } : task
        ));
    };

    const toggleCompleted = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const handleAddTask = () => {
        addTask(newTaskText);
        setNewTaskText('');
        setShowModal(false);
    };

    return (
        <div className="flex gap-4"> 
            <div className="bg-white rounded-lg p-3 w-full max-w-md">
                <div className='flex border-b-2 border-b-indigo-900 bg-indigo-400 rounded-t-lg pt-3'>
                    <FontAwesomeIcon icon={faListCheck} className='flex-none items-center text-3xl text-indigo-50 pl-3 pt-1 pb-2' />
                    <h1 className="flex-1 text-2xl font-bold mb-4 text-right pr-3 text-indigo-50">My ToDo List</h1>
                    <button
                        onClick={() => setShowModal(true)}
                        className="text-indigo-50 hover:text-yellow-200 text-xl"
                    >
                        <FontAwesomeIcon icon={faPlus} className='flex pr-2 pt-1 pb-4' />
                    </button>
                </div>

                <ul>
                    {tasks.map(task => (
                        <TodoItem
                            key={task.id}
                            task={task}
                            deleteTask={deleteTask}
                            toggleCompleted={toggleCompleted}
                            updateTask={updateTask}
                        />
                    ))}
                </ul>
            </div>


            {showModal && (
                <div className="bg-white rounded-lg shadow-lg p-3 w-80 overflow-hidden">
                    
                    <div className="flex items-center rounded-t-lg border-b-2 border-b-indigo-900 bg-indigo-400 pt-3 px-3 justify-between">
                        <h2 className="flex-1 text-lg font-bold text-indigo-50 pb-3">Add New Task</h2>
                        <button
                            onClick={() => setShowModal(false)}
                            className="text-indigo-50 hover:text-yellow-200 text-xl pb-3"
                        >
                            ✕
                        </button>
                    </div>

                    <div className="p-4">
                        <input
                            type="text"
                            value={newTaskText}
                            onChange={(e) => setNewTaskText(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
                            className="w-full border px-2 py-1 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter task..."
                        />
                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => setShowModal(false)}
                                className="px-3 py-1 rounded bg-red-100 hover:bg-red-150"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleAddTask}
                                className="px-3 py-1 rounded bg-pink-900 text-white hover:bg-pink-950"
                            >
                                Add
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default TodoList;

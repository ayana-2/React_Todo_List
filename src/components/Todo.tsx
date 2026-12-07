import { useState } from "react";

function Todo() {

    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState<string[]>([]);

    const addTask = () => {
        if (task.trim() === "") return;

        setTasks([...tasks, task]);
        setTask("");
    };

    const deleteTask = (index: number) => {
        setTasks(tasks.filter((_, i) => i !== index));
    };

    return (
        <div className="min-h-screen bg-gray-100 flex justify-center items-center">
            <div className="bg-white p-8 rounded-lg shadow-lg w-96">
                <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
                Todo Application
                </h1>

                <div className="flex gap-2">
                    <input
                        type="text"
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                        placeholder="Enter your task"
                        className="border border-gray-300 p-2 rounded w-full outline-none"
                    />

                <button
                    onClick={addTask}
                    className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
                >Add</button>
                </div>

                <h2 className="text-xl font-semibold mt-6 mb-3">
                My Tasks
                </h2>

                {tasks.length === 0 ? (
                <p className="text-gray-400 text-center">
                    No tasks available
                </p>
                ) : (

                tasks.map((item, index) => (
                    <div
                        key={index}
                        className="flex justify-between items-center bg-gray-100 p-3 rounded mb-2">
                        <p>{item}</p>

                    <button
                        onClick={() => deleteTask(index)}
                        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >Delete</button>
                    </div>
                ))
                )}

            </div>
        </div>
    );
}

export default Todo;

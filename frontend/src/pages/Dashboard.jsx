import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");

    useEffect(() => {
        API.get("/tasks").then(res => setTasks(res.data));
    }, []);

    const addTask = () => {
        if (!title) return;
        API.post("/tasks", { title }).then(res => {
            setTasks([...tasks, res.data]);
            setTitle("");
        });
    };

    const updateStatus = (id, status) => {
        API.put(`/tasks/${id}`, { status }).then(() => {
            setTasks(tasks.map(t => t.id === id ? { ...t, status } : t));
        });
    };

    const Column = ({ status, title, color }) => (
        <div className="flex-1 bg-gray-100 rounded-xl p-4 shadow">
            <h2 className={`text-lg font-bold mb-4 ${color}`}>{title}</h2>

            {tasks
                .filter(t => t.status === status)
                .map(t => (
                    <div
                        key={t.id}
                        className="bg-white p-3 rounded-lg shadow mb-3 flex justify-between items-center"
                    >
                        <span>{t.title}</span>

                        <div className="flex gap-2">
                            {status !== "todo" && (
                                <button onClick={() => updateStatus(t.id, "todo")}>⬅️</button>
                            )}
                            {status !== "doing" && (
                                <button onClick={() => updateStatus(t.id, "doing")}>➡️</button>
                            )}
                            {status !== "done" && (
                                <button onClick={() => updateStatus(t.id, "done")}>✔</button>
                            )}
                        </div>
                    </div>
                ))}
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <h1 className="text-3xl font-bold mb-6">TaskFlow Pro</h1>

            {/* Add Task */}
            <div className="flex gap-2 mb-6">
                <input
                    className="border p-2 rounded w-64"
                    placeholder="Nouvelle tâche..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button
                    onClick={addTask}
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                    Ajouter
                </button>
            </div>

            {/* Kanban */}
            <div className="flex gap-4">
                <Column status="todo" title="To Do" color="text-red-500" />
                <Column status="doing" title="Doing" color="text-yellow-500" />
                <Column status="done" title="Done" color="text-green-500" />
            </div>
        </div>
    );
}
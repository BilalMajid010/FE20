import { useReducer, useState } from "react";
import { taskReducer, initialState, actionTypes } from "./reducers/taskReducer";
import "./App.css";

function App() {
    const [state, dispatch] = useReducer(taskReducer, initialState);

    const [formData, setFormData] = useState({
        title: "",
        description: ""
    });

    const [editingId, setEditingId] = useState(null);

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (!formData.title.trim() || !formData.description.trim()) {
            dispatch({
                type: actionTypes.SET_ERROR,
                payload: "Please enter both title and description."
            });
            return;
        }

        if (editingId) {
            dispatch({
                type: actionTypes.UPDATE_TASK,
                payload: {
                    id: editingId,
                    title: formData.title,
                    description: formData.description
                }
            });

            setEditingId(null);
        } else {
            dispatch({
                type: actionTypes.ADD_TASK,
                payload: {
                    id: Date.now(),
                    title: formData.title,
                    description: formData.description,
                    status: "Pending",
                    priority: "Medium"
                }
            });
        }

        setFormData({
            title: "",
            description: ""
        });
    }

    function handleEdit(task) {
        setEditingId(task.id);

        setFormData({
            title: task.title,
            description: task.description
        });

        dispatch({
            type: actionTypes.CLEAR_ERROR
        });
    }

    function handleCancel() {
        setEditingId(null);

        setFormData({
            title: "",
            description: ""
        });

        dispatch({
            type: actionTypes.CLEAR_ERROR
        });
    }

    function handleDelete(id) {
        dispatch({
            type: actionTypes.DELETE_TASK,
            payload: id
        });

        if (editingId === id) {
            handleCancel();
        }
    }

    function handleStatusChange(id, status) {
        dispatch({
            type: actionTypes.CHANGE_STATUS,
            payload: { id, status }
        });
    }

    function handlePriorityChange(id, priority) {
        dispatch({
            type: actionTypes.CHANGE_PRIORITY,
            payload: { id, priority }
        });
    }

    const filteredTasks = state.tasks.filter(task => {
        if (state.filter === "All") {
            return true;
        }

        return task.status === state.filter;
    });

    const totalTasks = state.tasks.length;

    const completedTasks = state.tasks.filter(
        task => task.status === "Completed"
    ).length;

    const pendingTasks = state.tasks.filter(
        task => task.status === "Pending"
    ).length;

    const progressTasks = state.tasks.filter(
        task => task.status === "In Progress"
    ).length;

    return (
        <div className="container">
            <header>
                <div>
                    <h1>Task Manager</h1>
                    <p>Manage your daily tasks and progress</p>
                </div>
            </header>

            <div className="stats">
                <div className="stat-card">
                    <h2>{totalTasks}</h2>
                    <p>Total Tasks</p>
                </div>

                <div className="stat-card">
                    <h2>{pendingTasks}</h2>
                    <p>Pending</p>
                </div>

                <div className="stat-card">
                    <h2>{progressTasks}</h2>
                    <p>In Progress</p>
                </div>

                <div className="stat-card">
                    <h2>{completedTasks}</h2>
                    <p>Completed</p>
                </div>
            </div>

            <div className="main-content">
                <div className="form-section">
                    <h2>{editingId ? "Edit Task" : "Add New Task"}</h2>

                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            name="title"
                            placeholder="Task title"
                            value={formData.title}
                            onChange={handleChange}
                        />

                        <textarea
                            name="description"
                            placeholder="Task description"
                            value={formData.description}
                            onChange={handleChange}
                        />

                        {state.error && (
                            <p className="error">{state.error}</p>
                        )}

                        <button type="submit">
                            {editingId ? "Update Task" : "Add Task"}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={handleCancel}
                            >
                                Cancel
                            </button>
                        )}
                    </form>
                </div>

                <div className="tasks-section">
                    <div className="task-heading">
                        <h2>My Tasks</h2>

                        <select
                            value={state.filter}
                            onChange={e =>
                                dispatch({
                                    type: actionTypes.SET_FILTER,
                                    payload: e.target.value
                                })
                            }
                        >
                            <option value="All">All Tasks</option>
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>

                    {filteredTasks.length === 0 ? (
                        <p className="empty-message">
                            No tasks found.
                        </p>
                    ) : (
                        <div className="task-list">
                            {filteredTasks.map(task => (
                                <div className="task-card" key={task.id}>
                                    <div className="task-top">
                                        <h3>{task.title}</h3>

                                        <button
                                            className="delete-btn"
                                            onClick={() => handleDelete(task.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>

                                    <p>{task.description}</p>

                                    <div className="task-options">
                                        <div>
                                            <label>Status</label>

                                            <select
                                                value={task.status}
                                                onChange={e =>
                                                    handleStatusChange(
                                                        task.id,
                                                        e.target.value
                                                    )
                                                }
                                            >
                                                <option value="Pending">
                                                    Pending
                                                </option>
                                                <option value="In Progress">
                                                    In Progress
                                                </option>
                                                <option value="Completed">
                                                    Completed
                                                </option>
                                            </select>
                                        </div>

                                        <div>
                                            <label>Priority</label>

                                            <select
                                                value={task.priority}
                                                onChange={e =>
                                                    handlePriorityChange(
                                                        task.id,
                                                        e.target.value
                                                    )
                                                }
                                            >
                                                <option value="Low">Low</option>
                                                <option value="Medium">Medium</option>
                                                <option value="High">High</option>
                                            </select>
                                        </div>

                                        <button
                                            className="edit-btn"
                                            onClick={() => handleEdit(task)}
                                        >
                                            Edit
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;
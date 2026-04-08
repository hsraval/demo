// import { useEffect, useState } from "react";
// import API from "../utils/api";

// const Dashboard = () => {
//     const [tasks, setTasks] = useState([]);
//     const [title, setTitle] = useState("");
//     const [error, setError] = useState("");

//     const [editId, setEditId] = useState(null);
//     const [editTitle, setEditTitle] = useState("");

//     const fetchTasks = async () => {
//         try {
//             setError("");
//             const res = await API.get("/tasks");
//             setTasks(res.data.data);
//         } catch (err) {
//             setError(err.response?.data?.msg || "Unable to load tasks");
//         }
//     };

//     useEffect(() => {
//         fetchTasks();
//     }, []);

//     // ✅ Add Task
//     const addTask = async () => {
//         if (!title.trim()) {
//             setError("Task title cannot be empty");
//             return;
//         }

//         try {
//             setError("");
//             await API.post("/tasks", { title });
//             setTitle("");
//             fetchTasks();
//         } catch (err) {
//             setError(err.response?.data?.msg || "Unable to add task");
//         }
//     };

//     // ✅ Delete Task
//     const deleteTask = async (id) => {
//         try {
//             setError("");
//             await API.delete(`/tasks/${id}`);
//             fetchTasks();
//         } catch (err) {
//             setError(err.response?.data?.msg || "Unable to delete task");
//         }
//     };

//     // ✅ Start Editing
//     const startEdit = (task) => {
//         setEditId(task._id);
//         setEditTitle(task.title);
//     };

//     // ✅ Cancel Editing
//     const cancelEdit = () => {
//         setEditId(null);
//         setEditTitle("");
//     };

//     // ✅ Save Edited Task
//     const saveEdit = async (id) => {
//         if (!editTitle.trim()) {
//             setError("Title cannot be empty");
//             return;
//         }

//         try {
//             setError("");
//             await API.patch(`/tasks/${id}`, { title: editTitle });
//             setEditId(null);
//             setEditTitle("");
//             fetchTasks();
//         } catch (err) {
//             setError(err.response?.data?.msg || "Unable to update task");
//         }
//     };

//     return (
//         <div style={styles.container}>
//             <div style={styles.card}>
//                 <h2 style={styles.heading}>Dashboard</h2>

//                 {error && <p style={styles.error}>{error}</p>}

//                 {/* Add Task */}
//                 <div style={styles.inputContainer}>
//                     <input
//                         value={title}
//                         onChange={(e) => setTitle(e.target.value)}
//                         placeholder="Enter new task..."
//                         style={styles.input}
//                     />
//                     <button onClick={addTask} style={styles.addButton}>
//                         Add
//                     </button>
//                 </div>

//                 {/* Task List */}
//                 {tasks.length === 0 ? (
//                     <p style={styles.empty}>No tasks found</p>
//                 ) : (
//                     tasks.map((task) => (
//                         <div key={task._id} style={styles.task}>
                            
//                             {/* EDIT MODE */}
//                             {editId === task._id ? (
//                                 <>
//                                     <input
//                                         value={editTitle}
//                                         onChange={(e) =>
//                                             setEditTitle(e.target.value)
//                                         }
//                                         style={styles.input}
//                                     />
//                                     <button
//                                         onClick={() => saveEdit(task._id)}
//                                         style={styles.saveButton}
//                                     >
//                                         Save
//                                     </button>
//                                     <button
//                                         onClick={cancelEdit}
//                                         style={styles.cancelButton}
//                                     >
//                                         Cancel
//                                     </button>
//                                 </>
//                             ) : (
//                                 <>
//                                     <span>{task.title}</span>
//                                     <div>
//                                         <button
//                                             onClick={() => startEdit(task)}
//                                             style={styles.editButton}
//                                         >
//                                             Edit
//                                         </button>
//                                         <button
//                                             onClick={() => deleteTask(task._id)}
//                                             style={styles.deleteButton}
//                                         >
//                                             Delete
//                                         </button>
//                                     </div>
//                                 </>
//                             )}
//                         </div>
//                     ))
//                 )}
//             </div>
//         </div>
//     );
// };

// export default Dashboard;
import { useEffect, useState } from "react";
import API from "../utils/api";

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState(""); // ✅ NEW
    const [error, setError] = useState("");

    const [editId, setEditId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState(""); // ✅ NEW

    const fetchTasks = async () => {
        try {
            setError("");
            const res = await API.get("/tasks");
            setTasks(res.data.data);
        } catch (err) {
            setError(err.response?.data?.msg || "Unable to load tasks");
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // ✅ Add Task
    const addTask = async () => {
        if (!title.trim()) {
            setError("Task title cannot be empty");
            return;
        }

        try {
            setError("");
            await API.post("/tasks", { title, description }); // ✅ UPDATED
            setTitle("");
            setDescription(""); // ✅ NEW
            fetchTasks();
        } catch (err) {
            setError(err.response?.data?.msg || "Unable to add task");
        }
    };

    // ✅ Delete Task
    const deleteTask = async (id) => {
        try {
            setError("");
            await API.delete(`/tasks/${id}`);
            fetchTasks();
        } catch (err) {
            setError(err.response?.data?.msg || "Unable to delete task");
        }
    };

    // ✅ Start Editing
    const startEdit = (task) => {
        setEditId(task._id);
        setEditTitle(task.title);
        setEditDescription(task.description || ""); // ✅ NEW
    };

    // ✅ Cancel Editing
    const cancelEdit = () => {
        setEditId(null);
        setEditTitle("");
        setEditDescription(""); // ✅ NEW
    };

    // ✅ Save Edited Task
    const saveEdit = async (id) => {
        if (!editTitle.trim()) {
            setError("Title cannot be empty");
            return;
        }

        try {
            setError("");
            await API.patch(`/tasks/${id}`, { 
                title: editTitle, 
                description: editDescription // ✅ UPDATED
            });
            setEditId(null);
            setEditTitle("");
            setEditDescription(""); // ✅ NEW
            fetchTasks();
        } catch (err) {
            setError(err.response?.data?.msg || "Unable to update task");
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.heading}>Dashboard</h2>

                {error && <p style={styles.error}>{error}</p>}

                {/* Add Task */}
                <div style={styles.inputContainer}>
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter new task..."
                        style={styles.input}
                    />

                    {/* ✅ NEW DESCRIPTION INPUT */}
                    <input
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Enter description..."
                        style={styles.input}
                    />

                    <button onClick={addTask} style={styles.addButton}>
                        Add
                    </button>
                </div>

                {/* Task List */}
                {tasks.length === 0 ? (
                    <p style={styles.empty}>No tasks found</p>
                ) : (
                    tasks.map((task) => (
                        <div key={task._id} style={styles.task}>

                            {/* EDIT MODE */}
                            {editId === task._id ? (
                                <>
                                    <input
                                        value={editTitle}
                                        onChange={(e) =>
                                            setEditTitle(e.target.value)
                                        }
                                        style={styles.input}
                                    />

                                    {/* ✅ EDIT DESCRIPTION */}
                                    <input
                                        value={editDescription}
                                        onChange={(e) =>
                                            setEditDescription(e.target.value)
                                        }
                                        style={styles.input}
                                    />

                                    <button
                                        onClick={() => saveEdit(task._id)}
                                        style={styles.saveButton}
                                    >
                                        Save
                                    </button>
                                    <button
                                        onClick={cancelEdit}
                                        style={styles.cancelButton}
                                    >
                                        Cancel
                                    </button>
                                </>
                            ) : (
                                <>
                                    <div>
                                        <strong>{task.title}</strong>
                                        <p style={{ margin: 0, fontSize: "12px", color: "#555" }}>
                                            {task.description}
                                        </p>
                                    </div>

                                    <div>
                                        <button
                                            onClick={() => startEdit(task)}
                                            style={styles.editButton}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => deleteTask(task._id)}
                                            style={styles.deleteButton}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Dashboard;
// // 🎨 Styles
const styles = {
    container: {
        display: "flex",
        justifyContent: "center",
        marginTop: "50px"
    },
    card: {
        width: "400px",
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)"
    },
    heading: {
        textAlign: "center",
        marginBottom: "20px"
    },
    error: {
        color: "red",
        textAlign: "center",
        marginBottom: "10px"
    },
    inputContainer: {
        display: "flex",
        gap: "10px",
        marginBottom: "20px"
    },
    input: {
        flex: 1,
        padding: "8px",
        borderRadius: "5px",
        border: "1px solid #ccc"
    },
    addButton: {
        background: "#28a745",
        color: "#fff",
        border: "none",
        padding: "8px 12px",
        borderRadius: "5px",
        cursor: "pointer"
    },
    task: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px",
        borderBottom: "1px solid #eee"
    },
    editButton: {
        marginRight: "5px",
        background: "#ffc107",
        border: "none",
        padding: "5px 10px",
        borderRadius: "5px",
        cursor: "pointer"
    },
    deleteButton: {
        background: "red",
        color: "#fff",
        border: "none",
        padding: "5px 10px",
        borderRadius: "5px",
        cursor: "pointer"
    },
    saveButton: {
        background: "green",
        color: "#fff",
        border: "none",
        padding: "5px 10px",
        borderRadius: "5px",
        marginLeft: "5px"
    },
    cancelButton: {
        background: "gray",
        color: "#fff",
        border: "none",
        padding: "5px 10px",
        borderRadius: "5px",
        marginLeft: "5px"
    },
    empty: {
        textAlign: "center",
        color: "#777"
    }
};

// import { useEffect, useState } from "react";
// import API from "../utils/api";

// const Dashboard = () => {
//     const [tasks, setTasks] = useState([]);
//     const [title, setTitle] = useState("");
//     const [description, setDescription] = useState("");
//     const [editId, setEditId] = useState(null);

//     // ✅ Fetch tasks
//     const fetchTasks = async () => {
//         const res = await API.get("/tasks");
//         setTasks(res.data.data);
//     };

//     useEffect(() => {
//         fetchTasks();
//     }, []);

//     // ✅ Add Task
//     const addTask = async () => {
//         if (!title.trim()) return;

//         await API.post("/tasks", { title, description });
//         setTitle("");
//         setDescription("");
//         fetchTasks();
//     };

//     // ✅ Delete Task
//     const deleteTask = async (id) => {
//         await API.delete(`/tasks/${id}`);
//         fetchTasks();
//     };

//     // ✅ Start Edit
//     const startEdit = (task) => {
//         setEditId(task._id);
//         setTitle(task.title);
//         setDescription(task.description || "");
//     };

//     // ✅ Save Edit
//     const saveEdit = async () => {
//         if (!title.trim()) return;

//         await API.put(`/tasks/${editId}`, { title, description });
//         setEditId(null);
//         setTitle("");
//         setDescription("");
//         fetchTasks();
//     };

//     // ✅ Logout
//     const logout = () => {
//         localStorage.removeItem("token");
//         window.location.href = "/";
//     };

//     return (
//         <div style={{ padding: "20px" }}>
//             {/* Header */}
//             <div style={{ display: "flex", justifyContent: "space-between" }}>
//                 <h2>Dashboard</h2>
//                 <button style={{ height:"20px" }}onClick={logout}>Logout</button>
//             </div>

//             {/* Input Fields */}
//             <div style={{ marginTop: "20px" }}>
//                 <input
//                     value={title}
//                     onChange={(e) => setTitle(e.target.value)}
//                     placeholder="Enter title"
//                 />

//                 <input
//                     value={description}
//                     onChange={(e) => setDescription(e.target.value)}
//                     placeholder="Enter description (optional)"
//                     style={{ marginLeft: "10px" }}
//                 />

//                 {editId ? (
//                     <button onClick={saveEdit}>Save</button>
//                 ) : (
//                     <button onClick={addTask}>Add</button>
//                 )}
//             </div>

//             {/* Task List */}
//             <div style={{ marginTop: "20px" }}>
//                 {tasks.map((task) => (
//                     <div key={task._id} style={{ marginBottom: "10px" }}>
//                         <h4>{task.title}</h4>
//                         <p>{task.description}</p>

//                         <button onClick={() => startEdit(task)}>Edit</button>
//                         <button onClick={() => deleteTask(task._id)}>
//                             Delete
//                         </button>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// };

// export default Dashboard;

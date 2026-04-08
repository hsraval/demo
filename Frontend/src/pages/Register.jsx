import { useState } from "react";
import API from "../utils/api";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.name || !form.email || !form.password) {
            alert("All fields are required");
            return;
        }

        try {
            await API.post("/auth/register", form);
            alert("Registered Successfully");
            navigate("/");
        } catch (error) {
            alert(error.response?.data?.msg || "Registration failed");
        }
    };

    return (
        <div style={styles.container}>
            <form onSubmit={handleSubmit} style={styles.form}>
                <h2 style={styles.heading}>Register</h2>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={form.name}
                    onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                    }
                    style={styles.input}
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={form.email}
                    onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                    }
                    style={styles.input}
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={form.password}
                    onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                    }
                    style={styles.input}
                />

                <button type="submit" style={styles.button}>
                    Register
                </button>

                <p style={styles.text}>
                    Already have an account?{" "}
                    <Link to="/" style={styles.link}>
                        Login
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Register;

const styles = {
    container: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        background: "#f4f4f4"
    },
    form: {
        background: "#fff",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        width: "300px",
        display: "flex",
        flexDirection: "column"
    },
    heading: {
        textAlign: "center",
        marginBottom: "20px"
    },
    input: {
        padding: "10px",
        marginBottom: "15px",
        borderRadius: "5px",
        border: "1px solid #ccc"
    },
    button: {
        padding: "10px",
        background: "#007bff",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer"
    },
    text: {
        marginTop: "15px",
        textAlign: "center"
    },
    link: {
        color: "#007bff",
        textDecoration: "none",
        fontWeight: "bold"
    }
};
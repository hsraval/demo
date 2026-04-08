import { useState } from "react";
import API from "../utils/api";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        let newErrors = {};

        // ✅ Validation
        if (!form.email.trim()) {
            newErrors.email = "Email is required";
        }

        if (!form.password.trim()) {
            newErrors.password = "Password is required";
        }

        setErrors(newErrors);

        // ❌ Stop if errors exist
        if (Object.keys(newErrors).length > 0) return;

        try {
            const res = await API.post("/auth/login", form);

            localStorage.setItem("token", res.data.token);

            navigate("/dashboard");
        } catch (error) {
            // 🔥 Show backend error under password
            setErrors({
                password: error.response?.data?.msg || "Login failed"
            });
        }
    };

    return (
        <div style={styles.container}>
            <form onSubmit={handleSubmit} style={styles.form}>
                <h2 style={styles.heading}>Login</h2>

                {/* Email */}
                <input
                    type="email"
                    placeholder="Enter Email"
                    value={form.email}
                    onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                    }
                    style={styles.input}
                />
                {errors.email && (
                    <span style={styles.error}>{errors.email}</span>
                )}

                {/* Password */}
                <input
                    type="password"
                    placeholder="Enter Password"
                    value={form.password}
                    onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                    }
                    style={styles.input}
                />
                {errors.password && (
                    <span style={styles.error}>{errors.password}</span>
                )}

                <button type="submit" style={styles.button}>
                    Login
                </button>

                <p style={styles.text}>
                    Don’t have an account?{" "}
                    <Link to="/register" style={styles.link}>
                        Register
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Login;

// 🎨 Styles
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
        marginBottom: "5px",
        borderRadius: "5px",
        border: "1px solid #ccc"
    },
    error: {
        color: "red",
        fontSize: "12px",
        marginBottom: "10px"
    },
    button: {
        padding: "10px",
        background: "#007bff",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        marginTop: "10px"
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
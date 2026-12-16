import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../services/api";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("staff");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      toast.error("Please fill all required fields");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      await api.post("/auth/register", {
        name,
        email,
        password,
        role,
      });

      toast.success("Registration Successful");

      setName("");
      setEmail("");
      setPassword("");
      setRole("staff");

      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (err) {
      console.error("Register Error:", err);

      toast.error(
        err.response?.data?.message ||
          "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#eef3f8",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "#fff",
          padding: "35px",
          borderRadius: "16px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        }}
      >
        {/* Logo */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "10px",
          }}
        >
          <img
            src="/logo.png"
            alt="VEL Transport Logo"
            style={{
              width: "100px",
              height: "100px",
              objectFit: "contain",
            }}
          />
        </div>

        {/* Company */}
        <h2
          style={{
            textAlign: "center",
            color: "#003f73",
            marginBottom: "5px",
            fontSize: "30px",
            fontWeight: "800",
          }}
        >
          VEL TRANSPORT
        </h2>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "30px",
          }}
        >
          Create New Account
        </p>

        <form onSubmit={handleRegister}>

          {/* Name */}
          <label
            style={{
              display: "block",
              fontWeight: "600",
              marginBottom: "7px",
            }}
          >
            Name
          </label>

          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            style={inputStyle}
          />

          {/* Email */}
          <label
            style={{
              display: "block",
              fontWeight: "600",
              marginBottom: "7px",
            }}
          >
            Email
          </label>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            style={inputStyle}
          />

          {/* Password */}
          <label
            style={{
              display: "block",
              fontWeight: "600",
              marginBottom: "7px",
            }}
          >
            Password
          </label>

          <div
            style={{
              display: "flex",
              marginBottom: "20px",
            }}
          >
            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Enter Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              style={{
                ...inputStyle,
                marginBottom: 0,
                borderRadius:
                  "6px 0 0 6px",
              }}
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              style={{
                width: "60px",
                border: "1px solid #999",
                background: "#fff",
                cursor: "pointer",
                fontSize: "19px",
                borderRadius:
                  "0 6px 6px 0",
              }}
            >
              {showPassword
                ? "🙈"
                : "👁️"}
            </button>
          </div>

          {/* Role */}
          <label
            style={{
              display: "block",
              fontWeight: "600",
              marginBottom: "7px",
            }}
          >
            Role
          </label>

          <select
            value={role}
            onChange={(e) =>
              setRole(e.target.value)
            }
            style={inputStyle}
          >
            <option value="staff">
              Staff
            </option>

            <option value="admin">
              Admin
            </option>
          </select>

          {/* Register */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              marginTop: "10px",
              background: loading
                ? "#78909c"
                : "#003f73",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              fontSize: "17px",
              fontWeight: "700",
              cursor: loading
                ? "not-allowed"
                : "pointer",
            }}
          >
            {loading
              ? "REGISTERING..."
              : "REGISTER"}
          </button>

          {/* Login */}
          <button
            type="button"
            onClick={() =>
              navigate("/")
            }
            style={{
              width: "100%",
              padding: "13px",
              marginTop: "12px",
              background: "#fff",
              color: "#003f73",
              border:
                "1px solid #003f73",
              borderRadius: "6px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            ← Back to Login
          </button>

        </form>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "13px",
  fontSize: "15px",
  border: "1px solid #999",
  borderRadius: "6px",
  outline: "none",
  marginBottom: "20px",
  boxSizing: "border-box",
  background: "#f8fbff",
};

export default Register;
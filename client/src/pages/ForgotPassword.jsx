import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../services/api";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleResetPassword = async () => {
    if (!email || !newPassword || !confirmPassword) {
      toast.error("Please fill all fields");
      return;
    }

    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      await api.post("/auth/forgot-password", {
        email,
        newPassword,
      });

      toast.success("Password changed successfully");

      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Unable to reset password"
      );
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: "url('/logo.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        position: "relative",
      }}
    >
      {/* Background overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(255,255,255,0.72)",
        }}
      ></div>

      {/* Card */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "430px",
          maxWidth: "90%",
          background: "#fff",
          padding: "35px",
          borderRadius: "15px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <img
            src="/logo.png"
            alt="VEL Transport"
            style={{
              width: "100px",
              height: "100px",
              objectFit: "contain",
              marginBottom: "10px",
            }}
          />

          <h2
            style={{
              color: "#003366",
              marginBottom: "8px",
            }}
          >
            VEL TRANSPORT
          </h2>

          <p
            style={{
              color: "#555",
              marginBottom: "25px",
            }}
          >
            Reset your password
          </p>
        </div>

        {/* Email */}
        <label>Email</label>

        <input
          type="email"
          placeholder="Enter registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "13px",
            marginTop: "7px",
            marginBottom: "20px",
            border: "1px solid #aaa",
            borderRadius: "5px",
            fontSize: "15px",
            boxSizing: "border-box",
          }}
        />

        {/* New Password */}
        <label>New Password</label>

        <div
          style={{
            display: "flex",
            marginTop: "7px",
            marginBottom: "20px",
          }}
        >
          <input
            type={showNewPassword ? "text" : "password"}
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            style={{
              flex: 1,
              padding: "13px",
              border: "1px solid #aaa",
              borderRadius: "5px 0 0 5px",
              fontSize: "15px",
              boxSizing: "border-box",
            }}
          />

          <button
            type="button"
            onClick={() => setShowNewPassword(!showNewPassword)}
            style={{
              width: "55px",
              border: "1px solid #aaa",
              background: "#fff",
              cursor: "pointer",
              borderRadius: "0 5px 5px 0",
            }}
          >
            {showNewPassword ? "🙈" : "👁"}
          </button>
        </div>

        {/* Confirm Password */}
        <label>Confirm Password</label>

        <div
          style={{
            display: "flex",
            marginTop: "7px",
            marginBottom: "25px",
          }}
        >
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={{
              flex: 1,
              padding: "13px",
              border: "1px solid #aaa",
              borderRadius: "5px 0 0 5px",
              fontSize: "15px",
              boxSizing: "border-box",
            }}
          />

          <button
            type="button"
            onClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
            style={{
              width: "55px",
              border: "1px solid #aaa",
              background: "#fff",
              cursor: "pointer",
              borderRadius: "0 5px 5px 0",
            }}
          >
            {showConfirmPassword ? "🙈" : "👁"}
          </button>
        </div>

        {/* Reset Button */}
        <button
          onClick={handleResetPassword}
          style={{
            width: "100%",
            padding: "13px",
            background: "#003366",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          RESET PASSWORD
        </button>

        {/* Back to Login */}
        <button
          onClick={() => navigate("/")}
          style={{
            width: "100%",
            marginTop: "15px",
            padding: "11px",
            background: "transparent",
            color: "#003366",
            border: "none",
            cursor: "pointer",
            fontSize: "15px",
          }}
        >
          ← Back to Login
        </button>
      </div>
    </div>
  );
};

export default ForgotPassword;
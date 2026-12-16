import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import api from "../services/api";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ==========================================
  // LOGIN
  // ==========================================

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error(
        "Please enter email and password"
      );
      return;
    }

    try {
      const res = await api.post(
        "/auth/login",
        {
          email,
          password,
        }
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      toast.success(
        "Login Successful"
      );

      navigate("/dashboard");
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          "Invalid Email or Password"
      );
    }
  };

  return (
    <>
      {/* =========================================
          PAGE / RESPONSIVE STYLE
      ========================================= */}

      <style>
        {`
          html,
          body,
          #root {
            margin: 0;
            padding: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
          }

          * {
            box-sizing: border-box;
          }

          @media (max-width: 900px) {
            .login-container {
              justify-content: center !important;
              padding: 20px !important;
            }

            .login-card {
              max-width: 450px !important;
              width: 100% !important;
              border-radius: 14px !important;
              margin-right: 0 !important;
            }
          }

          @media (max-width: 500px) {
            .login-container {
              padding: 12px !important;
            }

            .login-card {
              padding: 25px 22px !important;
            }

            .company-name {
              font-size: 28px !important;
            }

            .login-subtitle {
              font-size: 16px !important;
            }

            .login-logo {
              width: 90px !important;
              height: 90px !important;
            }
          }
        `}
      </style>

      {/* =========================================
          MAIN LOGIN CONTAINER
      ========================================= */}

      <div
        className="login-container"
        style={{
          width: "100%",
          height: "100vh",
          minHeight: "100vh",

          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",

          /* FULL BACKGROUND IMAGE */
          backgroundImage:
            "url('/logo.png')",

          backgroundSize: "100% 100%",
          backgroundPosition:
            "center center",
          backgroundRepeat:
            "no-repeat",

          position: "relative",

          /* EXTREME RIGHT */
          padding:
            "20px 0 20px 20px",

          overflow: "hidden",
        }}
      >

        {/* =========================================
            LOGIN CARD
        ========================================= */}

        <div
          className="login-card"
          style={{
            position: "relative",
            zIndex: 2,

            width: "100%",
            maxWidth: "480px",

            marginRight: "0",

            background:
              "rgba(255,255,255,0.97)",

            padding: "32px 38px",

            /* RIGHT EDGE STYLE */
            borderRadius:
              "18px 0 0 18px",

            boxShadow:
              "0 15px 45px rgba(0,0,0,0.25)",

            border:
              "1px solid rgba(255,255,255,0.8)",
          }}
        >

          {/* =========================================
              LOGO
          ========================================= */}

          <div
            style={{
              display: "flex",
              justifyContent:
                "center",
              marginBottom: "8px",
            }}
          >

            <img
              className="login-logo"
              src="/logo.png"
              alt="VEL Transport Logo"
              style={{
                width: "105px",
                height: "105px",
                objectFit:
                  "contain",
              }}
            />

          </div>

          {/* =========================================
              COMPANY NAME
          ========================================= */}

          <h1
            className="company-name"
            style={{
              margin: 0,
              textAlign: "center",

              color: "#003f73",

              fontSize: "34px",
              fontWeight: "800",

              letterSpacing: "1px",
            }}
          >
            VEL TRANSPORT
          </h1>

          {/* GOLD LINE */}

          <div
            style={{
              width: "55px",
              height: "3px",

              background: "#d49b2a",

              margin:
                "10px auto 12px",

              borderRadius: "10px",
            }}
          ></div>

          {/* =========================================
              SUBTITLE
          ========================================= */}

          <p
            className="login-subtitle"
            style={{
              textAlign: "center",

              fontSize: "17px",
              color: "#555",

              margin:
                "0 0 25px 0",
            }}
          >
            Login to your account
          </p>

          {/* =========================================
              EMAIL
          ========================================= */}

          <label
            style={{
              display: "block",
              fontSize: "15px",
              fontWeight: "700",
              color: "#263238",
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
              setEmail(
                e.target.value
              )
            }
            style={{
              width: "100%",

              padding:
                "13px 14px",

              fontSize: "15px",

              border:
                "1px solid #b8c2cc",

              borderRadius: "7px",

              outline: "none",

              background:
                "#f5f9ff",

              marginBottom:
                "18px",
            }}
          />

          {/* =========================================
              PASSWORD
          ========================================= */}

          <label
            style={{
              display: "block",
              fontSize: "15px",
              fontWeight: "700",
              color: "#263238",
              marginBottom: "7px",
            }}
          >
            Password
          </label>

          <div
            style={{
              display: "flex",
              width: "100%",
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
                setPassword(
                  e.target.value
                )
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleLogin();
                }
              }}
              style={{
                flex: 1,
                minWidth: 0,

                padding:
                  "13px 14px",

                fontSize: "15px",

                border:
                  "1px solid #b8c2cc",

                borderRight:
                  "none",

                borderRadius:
                  "7px 0 0 7px",

                outline: "none",

                background:
                  "#f5f9ff",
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
                width: "58px",

                border:
                  "1px solid #b8c2cc",

                background: "#fff",

                cursor:
                  "pointer",

                fontSize:
                  "18px",

                borderRadius:
                  "0 7px 7px 0",
              }}
            >
              {showPassword
                ? "🙈"
                : "👁️"}
            </button>

          </div>

          {/* =========================================
              FORGOT PASSWORD
          ========================================= */}

          <div
            style={{
              textAlign: "right",
              marginTop: "10px",
            }}
          >

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/forgot-password"
                )
              }
              style={{
                border: "none",

                background:
                  "transparent",

                color: "#07549a",

                fontSize: "14px",

                fontWeight: "700",

                cursor:
                  "pointer",

                padding: 0,
              }}
            >
              Forgot Password?
            </button>

          </div>

          {/* =========================================
              LOGIN BUTTON
          ========================================= */}

          <button
            type="button"
            onClick={
              handleLogin
            }
            style={{
              width: "100%",

              marginTop: "22px",

              padding: "13px",

              background:
                "linear-gradient(135deg, #003f73, #07549a)",

              color: "#fff",

              border: "none",

              cursor:
                "pointer",

              borderRadius: "7px",

              fontSize: "17px",

              fontWeight: "800",

              letterSpacing:
                "0.5px",

              boxShadow:
                "0 5px 12px rgba(0,63,115,0.25)",
            }}
          >
            LOGIN
          </button>

          {/* =========================================
              CREATE NEW ACCOUNT
          ========================================= */}

          <button
            type="button"
            onClick={() =>
              navigate(
                "/register"
              )
            }
            style={{
              width: "100%",

              marginTop: "10px",

              padding: "12px",

              background: "#fff",

              color: "#003f73",

              border:
                "1px solid #003f73",

              cursor:
                "pointer",

              borderRadius: "7px",

              fontSize: "15px",

              fontWeight: "700",
            }}
          >
            CREATE NEW ACCOUNT
          </button>

          {/* =========================================
              FOOTER TEXT
          ========================================= */}

          <p
            style={{
              textAlign:
                "center",

              margin:
                "18px 0 0",

              fontSize: "11px",

              color: "#777",

              letterSpacing:
                "0.3px",
            }}
          >
            Connecting Loads.
            Delivering Trust.
          </p>

        </div>

      </div>
    </>
  );
};

export default Login;
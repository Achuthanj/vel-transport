import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <div
      style={{
        width: "230px",
        minHeight: "100vh",
        background: "#0B2E59",
        color: "#fff",
        padding: "20px 14px",
        boxSizing: "border-box",
      }}
    >

      {/* =================================
          COMPANY LOGO / NAME
      ================================= */}

      <div
        style={{
          textAlign: "center",
          paddingBottom: "25px",
          marginBottom: "20px",
          borderBottom:
            "1px solid rgba(255,255,255,0.15)",
        }}
      >

        {/* LOGO IMAGE */}

        <div
          style={{
            marginBottom: "5px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src="/logo.png"
            alt="VEL Transport"
            style={{
              width: "65px",
              height: "65px",
              objectFit: "contain",
            }}
          />
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: "21px",
            fontWeight: "700",
            color: "#fff",
          }}
        >
          VEL TRANSPORT
        </h2>

        <p
          style={{
            marginTop: "8px",
            marginBottom: 0,
            fontSize: "13px",
            color: "#c9d6e5",
          }}
        >
          Management System
        </p>

      </div>

      {/* =================================
          MENU
      ================================= */}

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >

        {/* Dashboard */}

        <NavLink
          to="/dashboard"
          style={({ isActive }) => ({
            width: "100%",
            padding: "14px",
            borderRadius: "9px",
            textDecoration: "none",
            color: "#fff",
            background:
              isActive
                ? "#1976D2"
                : "#123F73",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "15px",
            fontWeight: "600",
            boxSizing: "border-box",
          })}
        >
          <span>📊</span>
          <span>Dashboard</span>
        </NavLink>

        {/* Add Booking */}

        <NavLink
          to="/booking/new"
          style={({ isActive }) => ({
            width: "100%",
            padding: "14px",
            borderRadius: "9px",
            textDecoration: "none",
            color: "#fff",
            background:
              isActive
                ? "#1976D2"
                : "#123F73",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "15px",
            fontWeight: "600",
            boxSizing: "border-box",
          })}
        >
          <span>➕</span>
          <span>Add Booking</span>
        </NavLink>

        {/* View Bookings */}

        <NavLink
          to="/bookings"
          style={({ isActive }) => ({
            width: "100%",
            padding: "14px",
            borderRadius: "9px",
            textDecoration: "none",
            color: "#fff",
            background:
              isActive
                ? "#1976D2"
                : "#123F73",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            fontSize: "15px",
            fontWeight: "600",
            boxSizing: "border-box",
          })}
        >
          <span>📋</span>
          <span>View Bookings</span>
        </NavLink>

      </div>

      {/* =================================
          LOGOUT
      ================================= */}

      <button
        onClick={handleLogout}
        style={{
          position: "absolute",
          left: "14px",
          bottom: "20px",

          width: "202px",

          padding: "13px",

          border: "none",
          borderRadius: "9px",

          background: "#DC3545",
          color: "#fff",

          fontSize: "15px",
          fontWeight: "600",

          cursor: "pointer",
        }}
      >
        🚪 Logout
      </button>

    </div>
  );
};

export default Sidebar;
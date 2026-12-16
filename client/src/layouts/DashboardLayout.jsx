import Sidebar from "../components/Sidebar";
import "../App.css";

const DashboardLayout = ({ children }) => {
  return (
    <div className="dashboard-layout">

      {/* =========================
          LEFT SIDEBAR
      ========================= */}

      <aside className="dashboard-sidebar">
        <Sidebar />
      </aside>

      {/* =========================
          RIGHT CONTENT
      ========================= */}

      <main className="dashboard-main">

        <div className="dashboard-content">
          {children}
        </div>

      </main>

    </div>
  );
};

export default DashboardLayout;
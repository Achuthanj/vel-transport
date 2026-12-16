import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

const Dashboard = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [dateTime, setDateTime] = useState(new Date());

  // ==========================================
  // LOAD DASHBOARD DATA
  // ==========================================

  useEffect(() => {
    fetchBookings();

    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // ==========================================
  // FETCH RECENT BOOKINGS
  // ==========================================

  const fetchBookings = async () => {
    try {
      const res = await api.get("/bookings");

      setBookings(
        (res.data.bookings || []).slice(0, 5)
      );
    } catch (err) {
      console.log("Fetch Bookings Error:", err);
    }
  };

  // ==========================================
  // DASHBOARD
  // ==========================================

  return (
    <DashboardLayout>

      <div
        className="container-fluid"
        style={{
          paddingBottom: "40px",
        }}
      >

        <div
          className="card shadow border-0"
          style={{
            overflow: "hidden",
          }}
        >

          {/* =====================================
              HEADER
          ===================================== */}

          <div
            className="text-white text-center"
            style={{
              background: "#176ff2",
              padding: "22px 15px",
            }}
          >

            <h2
              style={{
                margin: 0,
                fontSize: "32px",
                fontWeight: "800",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "12px",
              }}
            >

              <img
                src="/logo.png"
                alt="VEL Transport"
                style={{
                  width: "55px",
                  height: "55px",
                  objectFit: "contain",
                }}
              />

              <span>
                VEL TRANSPORT MANAGEMENT SYSTEM
              </span>

            </h2>

            <p
              style={{
                margin: "10px 0 0",
                fontSize: "20px",
                fontWeight: "500",
              }}
            >
              Welcome Admin 👋
            </p>

          </div>


          <div className="card-body">

            {/* =====================================
                MAIN ACTION BUTTONS
            ===================================== */}

            <div
              className="row mb-4"
              style={{
                display: "flex",
                alignItems: "stretch",
              }}
            >

              {/* ==================================
                  ADD BOOKING
              ================================== */}

              <div
                className="col-lg-3 col-md-6 mb-3 d-flex"
              >

                <button
                  className="btn w-100"
                  onClick={() =>
                    navigate("/booking/new")
                  }
                  style={{
                    height: "175px",
                    minHeight: "175px",

                    background: "#198754",
                    color: "#fff",

                    border: "none",
                    borderRadius: "14px",

                    fontSize: "22px",
                    fontWeight: "700",

                    boxShadow:
                      "0 6px 15px rgba(0,0,0,0.12)",

                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",

                    gap: "12px",

                    transition:
                      "transform 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(0)";
                  }}
                >

                  <span
                    style={{
                      fontSize: "45px",
                      lineHeight: "1",
                    }}
                  >
                    ➕
                  </span>

                  <span>
                    Add Booking
                  </span>

                </button>

              </div>


              {/* ==================================
                  VIEW BOOKINGS
              ================================== */}

              <div
                className="col-lg-3 col-md-6 mb-3 d-flex"
              >

                <button
                  className="btn w-100"
                  onClick={() =>
                    navigate("/bookings")
                  }
                  style={{
                    height: "175px",
                    minHeight: "175px",

                    background: "#1266d6",
                    color: "#fff",

                    border: "none",
                    borderRadius: "14px",

                    fontSize: "22px",
                    fontWeight: "700",

                    boxShadow:
                      "0 6px 15px rgba(0,0,0,0.12)",

                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",

                    gap: "12px",

                    transition:
                      "transform 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(0)";
                  }}
                >

                  <span
                    style={{
                      fontSize: "45px",
                      lineHeight: "1",
                    }}
                  >
                    📋
                  </span>

                  <span>
                    View Bookings
                  </span>

                </button>

              </div>


              {/* ==================================
                  BLOCK VEHICLE
              ================================== */}

              <div
                className="col-lg-3 col-md-6 mb-3 d-flex"
              >

                <button
                  className="btn w-100"
                  onClick={() =>
                    navigate("/block-vehicle")
                  }
                  style={{
                    height: "175px",
                    minHeight: "175px",

                    background: "#e31b23",
                    color: "#fff",

                    border: "none",
                    borderRadius: "14px",

                    fontSize: "22px",
                    fontWeight: "700",

                    boxShadow:
                      "0 6px 15px rgba(0,0,0,0.12)",

                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",

                    gap: "12px",

                    transition:
                      "transform 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(0)";
                  }}
                >

                  <span
                    style={{
                      fontSize: "45px",
                      lineHeight: "1",
                    }}
                  >
                    🚫
                  </span>

                  <span>
                    Block Vehicle
                  </span>

                </button>

              </div>


              {/* ==================================
                  BLOCKED VEHICLES
              ================================== */}

              <div
                className="col-lg-3 col-md-6 mb-3 d-flex"
              >

                <button
                  className="btn w-100"
                  onClick={() =>
                    navigate("/blocked-vehicles")
                  }
                  style={{
                    height: "175px",
                    minHeight: "175px",

                    background: "#991b1e",
                    color: "#fff",

                    border: "none",
                    borderRadius: "14px",

                    fontSize: "22px",
                    fontWeight: "700",

                    boxShadow:
                      "0 6px 15px rgba(0,0,0,0.12)",

                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",

                    gap: "12px",

                    transition:
                      "transform 0.2s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(0)";
                  }}
                >

                  {/* SAME ICON AS BLOCK VEHICLE */}

                  <span
                    style={{
                      fontSize: "45px",
                      lineHeight: "1",
                    }}
                  >
                    🚫
                  </span>

                  <span>
                    Blocked Vehicles
                  </span>

                </button>

              </div>

            </div>


            {/* =====================================
                DATE & TIME
            ===================================== */}

            <div
              className="card mb-4"
              style={{
                borderRadius: "10px",
                border: "1px solid #d5d5d5",
              }}
            >

              <div
                className="card-body text-center"
                style={{
                  padding: "30px 20px",
                }}
              >

                <h4
                  style={{
                    fontSize: "24px",
                    fontWeight: "600",
                    marginBottom: "12px",
                  }}
                >
                  📅 Today's Date & Time
                </h4>

                <h5
                  style={{
                    fontSize: "22px",
                    fontWeight: "600",
                    marginBottom: "8px",
                  }}
                >
                  {dateTime.toLocaleDateString(
                    "en-IN"
                  )}
                </h5>

                <h4
                  style={{
                    fontSize: "25px",
                    fontWeight: "600",
                    margin: 0,
                  }}
                >
                  {dateTime.toLocaleTimeString(
                    "en-IN"
                  )}
                </h4>

              </div>

            </div>


            {/* =====================================
                RECENT BOOKINGS
            ===================================== */}

            <div
              className="card mb-4"
              style={{
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >

              <div
                className="card-header text-white"
                style={{
                  background: "#17233c",
                  fontSize: "18px",
                  fontWeight: "700",
                  padding: "14px 18px",
                }}
              >
                📋 Recent Bookings
              </div>


              <div className="table-responsive">

                <table
                  className="table table-bordered mb-0"
                >

                  <thead>

                    <tr>

                      <th>
                        Booking No
                      </th>

                      <th>
                        Party
                      </th>

                      <th>
                        Vehicle
                      </th>

                      <th>
                        Route
                      </th>

                    </tr>

                  </thead>


                  <tbody>

                    {bookings.length > 0 ? (

                      bookings.map((b) => (

                        <tr
                          key={b._id}
                        >

                          <td>
                            {b.bookingNo || "-"}
                          </td>

                          <td>
                            {b.partyName || "-"}
                          </td>

                          <td>
                            {b.vehicleNumber || "-"}
                          </td>

                          <td>
                            {b.from || "-"} →{" "}
                            {b.to || "-"}
                          </td>

                        </tr>

                      ))

                    ) : (

                      <tr>

                        <td
                          colSpan="4"
                          className="text-center"
                          style={{
                            padding: "25px",
                          }}
                        >
                          No recent bookings found.
                        </td>

                      </tr>

                    )}

                  </tbody>

                </table>

              </div>

            </div>


            {/* =====================================
                COMPANY NOTICE
            ===================================== */}

            <div
              className="alert alert-info"
              style={{
                borderRadius: "10px",
                padding: "18px 20px",
              }}
            >

              <h5
                style={{
                  fontWeight: "700",
                  marginBottom: "12px",
                }}
              >
                📢 Company Notice
              </h5>

              <ul
                className="mb-0"
                style={{
                  lineHeight: "1.8",
                }}
              >

                <li>
                  Drive Safely.
                </li>

                <li>
                  Verify Driver Documents.
                </li>

                <li>
                  Collect Pending Balance.
                </li>

                <li>
                  Customer Satisfaction is Our Priority.
                </li>

                <li>
                  Check blocked vehicles before
                  creating a new booking.
                </li>

              </ul>

            </div>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default Dashboard;
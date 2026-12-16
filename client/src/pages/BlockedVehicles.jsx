import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

const BlockedVehicles = () => {
  const navigate = useNavigate();

  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // FETCH BLOCKED VEHICLES
  // ==========================================

  useEffect(() => {
    fetchBlockedVehicles();
  }, []);

  const fetchBlockedVehicles = async () => {
    try {
      setLoading(true);

      const res = await api.get("/blocked-vehicles");

      console.log(
        "Blocked Vehicle Response:",
        res.data
      );

      setVehicles(
        Array.isArray(res.data.vehicles)
          ? res.data.vehicles
          : []
      );

    } catch (error) {
      console.log(
        "Fetch Blocked Vehicles Error:",
        error
      );

      setVehicles([]);

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // UNBLOCK VEHICLE
  // ==========================================

  const unblockVehicle = async (id) => {
    const confirmUnblock = window.confirm(
      "Are you sure you want to unblock this vehicle?"
    );

    if (!confirmUnblock) {
      return;
    }

    try {

      await api.put(
        `/blocked-vehicles/${id}/unblock`
      );

      alert(
        "Vehicle Unblocked Successfully"
      );

      fetchBlockedVehicles();

    } catch (error) {

      console.log(
        "Unblock Vehicle Error:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Unable to unblock vehicle"
      );
    }
  };

  // ==========================================
  // FORMAT DATE
  // ==========================================

  const formatDate = (date) => {
    if (!date) {
      return "-";
    }

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }
    );
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <DashboardLayout>

        <div className="container-fluid">

          <div
            className="text-center"
            style={{
              padding: "80px",
              fontSize: "20px",
              fontWeight: "600",
            }}
          >
            Loading Blocked Vehicles...
          </div>

        </div>

      </DashboardLayout>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <DashboardLayout>

      <div
        className="container-fluid"
        style={{
          paddingBottom: "40px",
        }}
      >

        {/* ======================================
            HEADER
        ====================================== */}

        <div
          className="card shadow border-0 mb-4"
        >

          <div
            className="card-header text-white"
            style={{
              background:
                "linear-gradient(90deg, #b91c1c, #dc2626)",
              padding: "20px",
            }}
          >

            <div
              className="d-flex justify-content-between align-items-center"
            >

              <div>

                <h3
                  className="mb-1"
                  style={{
                    fontWeight: "800",
                  }}
                >
                  🚫 BLOCKED VEHICLES
                </h3>

                <small>
                  Vehicles currently restricted
                  from booking
                </small>

              </div>

              <button
                className="btn btn-light"
                onClick={() =>
                  navigate("/dashboard")
                }
                style={{
                  fontWeight: "600",
                }}
              >
                ← Dashboard
              </button>

            </div>

          </div>

          {/* ====================================
              BODY
          ==================================== */}

          <div className="card-body">

            {/* COUNT */}

            <div
              className="alert alert-danger"
              style={{
                fontWeight: "600",
              }}
            >
              🚫 Currently Blocked Vehicles:{" "}
              <strong>
                {vehicles.length}
              </strong>
            </div>

            {/* ==================================
                EMPTY
            ================================== */}

            {vehicles.length === 0 ? (

              <div
                className="text-center"
                style={{
                  padding: "70px 20px",
                  border:
                    "2px dashed #cbd5e1",
                  borderRadius: "12px",
                  background: "#f8fafc",
                }}
              >

                <div
                  style={{
                    fontSize: "55px",
                    marginBottom: "15px",
                  }}
                >
                  🚛
                </div>

                <h4
                  style={{
                    color: "#475569",
                    fontWeight: "700",
                  }}
                >
                  No Blocked Vehicles
                </h4>

                <p
                  style={{
                    color: "#64748b",
                  }}
                >
                  There are currently no blocked
                  vehicles in the system.
                </p>

              </div>

            ) : (

              /* ==================================
                  VEHICLE LIST
              ================================== */

              <div
                className="row"
              >

                {vehicles.map((vehicle) => (

                  <div
                    className="col-lg-6 col-xl-4 mb-4"
                    key={vehicle._id}
                  >

                    <div
                      className="card h-100 shadow-sm"
                      style={{
                        border:
                          "1px solid #fecaca",
                        borderRadius: "12px",
                        overflow: "hidden",
                      }}
                    >

                      {/* CARD HEADER */}

                      <div
                        style={{
                          background:
                            "#fee2e2",
                          padding: "15px",
                          borderBottom:
                            "1px solid #fecaca",
                        }}
                      >

                        <div
                          style={{
                            display: "flex",
                            justifyContent:
                              "space-between",
                            alignItems: "center",
                          }}
                        >

                          <strong
                            style={{
                              color: "#991b1b",
                              fontSize: "18px",
                            }}
                          >
                            🚛{" "}
                            {vehicle.vehicleNumber}
                          </strong>

                          <span
                            className="badge bg-danger"
                          >
                            BLOCKED
                          </span>

                        </div>

                      </div>

                      {/* CARD BODY */}

                      <div
                        className="card-body"
                      >

                        <div
                          style={{
                            marginBottom: "15px",
                          }}
                        >

                          <div
                            style={{
                              fontSize: "12px",
                              color: "#64748b",
                              fontWeight: "700",
                              marginBottom: "4px",
                            }}
                          >
                            REASON
                          </div>

                          <div
                            style={{
                              fontSize: "16px",
                              fontWeight: "600",
                              color: "#1e293b",
                            }}
                          >
                            {vehicle.reason}
                          </div>

                        </div>

                        <div
                          style={{
                            marginBottom: "20px",
                          }}
                        >

                          <div
                            style={{
                              fontSize: "12px",
                              color: "#64748b",
                              fontWeight: "700",
                              marginBottom: "4px",
                            }}
                          >
                            BLOCKED DATE
                          </div>

                          <div
                            style={{
                              fontSize: "15px",
                              fontWeight: "600",
                            }}
                          >
                            {formatDate(
                              vehicle.blockedDate
                            )}
                          </div>

                        </div>

                        {/* WARNING */}

                        <div
                          className="alert alert-warning"
                          style={{
                            fontSize: "13px",
                            marginBottom: "15px",
                          }}
                        >
                          ⚠️ This vehicle cannot be
                          used for booking.
                        </div>

                        {/* UNBLOCK */}

                        <button
                          className="btn btn-outline-success w-100"
                          onClick={() =>
                            unblockVehicle(
                              vehicle._id
                            )
                          }
                          style={{
                            fontWeight: "700",
                          }}
                        >
                          🔓 Unblock Vehicle
                        </button>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            )}

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default BlockedVehicles;
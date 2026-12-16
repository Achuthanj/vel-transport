import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

const BlockVehicle = () => {
  const navigate = useNavigate();

  // ==========================================
  // STATE
  // ==========================================

  const [vehicleNumber, setVehicleNumber] =
    useState("");

  const [reason, setReason] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  // ==========================================
  // HANDLE VEHICLE NUMBER
  // ==========================================

  const handleVehicleNumberChange = (e) => {
    setVehicleNumber(
      e.target.value.toUpperCase()
    );
  };

  // ==========================================
  // BLOCK VEHICLE
  // ==========================================

  const handleBlockVehicle = async (e) => {
    e.preventDefault();

    // Remove extra spaces
    const formattedVehicle =
      vehicleNumber.trim().toUpperCase();

    const formattedReason =
      reason.trim();

    // ========================================
    // VALIDATION
    // ========================================

    if (!formattedVehicle) {
      alert("Please enter vehicle number.");
      return;
    }

    if (!formattedReason) {
      alert("Please enter the reason.");
      return;
    }

    try {
      setLoading(true);

      // ======================================
      // SEND TO BACKEND
      // POST /api/blocked-vehicles
      // ======================================

      const res = await api.post(
        "/blocked-vehicles",
        {
          vehicleNumber:
            formattedVehicle,

          reason:
            formattedReason,
        }
      );

      // ======================================
      // SUCCESS
      // ======================================

      if (res.data.success) {
        alert(
          `🚫 ${formattedVehicle} has been blocked successfully.`
        );

        // Clear form
        setVehicleNumber("");
        setReason("");

        // Go to blocked vehicles page
        navigate("/blocked-vehicles");
      }

    } catch (error) {

      console.log(
        "Block Vehicle Error:",
        error
      );

      // ======================================
      // BACKEND ERROR MESSAGE
      // ======================================

      const message =
        error.response?.data?.message ||
        "Unable to block vehicle.";

      alert(`❌ ${message}`);

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <DashboardLayout>

      <div
        className="container-fluid"
        style={{
          paddingBottom: "50px",
        }}
      >

        {/* ====================================
            MAIN CARD
        ==================================== */}

        <div
          className="card shadow border-0"
          style={{
            maxWidth: "750px",
            margin: "30px auto",
            borderRadius: "14px",
            overflow: "hidden",
          }}
        >

          {/* ==================================
              HEADER
          ================================== */}

          <div
            style={{
              background:
                "linear-gradient(90deg, #991b1b, #dc2626)",
              color: "#fff",
              padding: "25px",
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
                  🚫 BLOCK VEHICLE
                </h3>

                <small>
                  Restrict a vehicle from future
                  bookings
                </small>

              </div>

              <button
                type="button"
                className="btn btn-light"
                onClick={() =>
                  navigate("/dashboard")
                }
                style={{
                  fontWeight: "700",
                }}
              >
                ← Dashboard
              </button>

            </div>

          </div>

          {/* ==================================
              BODY
          ================================== */}

          <div className="card-body p-4">

            {/* =================================
                WARNING
            ================================= */}

            <div
              className="alert alert-warning"
              style={{
                borderRadius: "10px",
                fontSize: "14px",
              }}
            >

              <strong>
                ⚠️ Important:
              </strong>

              <br />

              Once a vehicle is blocked, it cannot
              be used for booking until it is
              manually unblocked.

            </div>

            {/* =================================
                FORM
            ================================= */}

            <form
              onSubmit={handleBlockVehicle}
            >

              {/* ===============================
                  VEHICLE NUMBER
              =============================== */}

              <div className="mb-4">

                <label
                  className="form-label"
                  style={{
                    fontWeight: "700",
                    fontSize: "15px",
                  }}
                >
                  🚛 Vehicle Number
                </label>

                <input
                  type="text"
                  className="form-control"
                  value={vehicleNumber}
                  onChange={
                    handleVehicleNumberChange
                  }
                  placeholder="Example: TN 38 AB 1234"
                  maxLength={20}
                  autoComplete="off"
                  style={{
                    height: "52px",
                    fontSize: "17px",
                    fontWeight: "700",
                    textTransform: "uppercase",
                    borderRadius: "8px",
                  }}
                />

                <small
                  className="text-muted"
                >
                  Enter the vehicle registration
                  number.
                </small>

              </div>

              {/* ===============================
                  REASON
              =============================== */}

              <div className="mb-4">

                <label
                  className="form-label"
                  style={{
                    fontWeight: "700",
                    fontSize: "15px",
                  }}
                >
                  📝 Block Reason
                </label>

                <textarea
                  className="form-control"
                  value={reason}
                  onChange={(e) =>
                    setReason(
                      e.target.value
                    )
                  }
                  placeholder="Example: Vehicle Damaged"
                  rows="4"
                  maxLength={250}
                  style={{
                    fontSize: "16px",
                    borderRadius: "8px",
                    resize: "vertical",
                  }}
                />

                <small
                  className="text-muted"
                >
                  Enter why this vehicle is being
                  blocked.

                </small>

              </div>

              {/* ===============================
                  PREVIEW
              =============================== */}

              {vehicleNumber.trim() &&
                reason.trim() && (

                <div
                  style={{
                    background: "#fef2f2",
                    border:
                      "1px solid #fecaca",
                    borderRadius: "10px",
                    padding: "18px",
                    marginBottom: "25px",
                  }}
                >

                  <div
                    style={{
                      color: "#991b1b",
                      fontWeight: "800",
                      fontSize: "17px",
                      marginBottom: "12px",
                    }}
                  >
                    🚫 VEHICLE BLOCKED
                  </div>

                  <div
                    style={{
                      marginBottom: "7px",
                    }}
                  >
                    <strong>
                      Vehicle:
                    </strong>{" "}
                    {vehicleNumber
                      .trim()
                      .toUpperCase()}
                  </div>

                  <div>
                    <strong>
                      Reason:
                    </strong>{" "}
                    {reason.trim()}
                  </div>

                </div>

              )}

              {/* ===============================
                  BUTTONS
              =============================== */}

              <div
                className="d-flex gap-2"
                style={{
                  marginTop: "10px",
                }}
              >

                {/* CANCEL */}

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() =>
                    navigate("/dashboard")
                  }
                  disabled={loading}
                  style={{
                    flex: 1,
                    height: "50px",
                    fontWeight: "700",
                    borderRadius: "8px",
                  }}
                >
                  Cancel
                </button>

                {/* BLOCK */}

                <button
                  type="submit"
                  className="btn btn-danger"
                  disabled={loading}
                  style={{
                    flex: 2,
                    height: "50px",
                    fontWeight: "800",
                    borderRadius: "8px",
                  }}
                >

                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                      ></span>

                      Blocking Vehicle...
                    </>
                  ) : (
                    <>
                      🚫 Block Vehicle
                    </>
                  )}

                </button>

              </div>

            </form>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default BlockVehicle;
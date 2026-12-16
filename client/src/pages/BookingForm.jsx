import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

const BookingForm = () => {
  const navigate = useNavigate();

  // ==========================================
  // FORM DATA
  // ==========================================

  const [formData, setFormData] = useState({
    partyName: "",
    from: "",
    to: "",
    vehicleNumber: "",

    lorryRent: "",
    loadingCharges: "",
    unloadingCharges: "",
    advance: "",
    balance: "",

    driverName: "",
    driverCell: "",

    ownerName: "",
    ownerCell: "",

    recommendCell: "",

    commission: "",

    deliveryDate: "",
    deliveryTime: "",
  });

  // ==========================================
  // ITEMS
  // ==========================================

  const itemOptions = [
    "Rice",
    "Bricks",
    "Paddy (Dhan)",
    "Steel",
    "Bran (Thavudu)",
    "White Cement",
    "Cement",
    "Machinery",
    "Plastic",
    "Maida (Refined Flour)",
    "Turmeric Powder",
    "Broken Rice",
    "Solam (Sorghum)",
    "Salt",
    "Tree",
    "Cotton",
    "Others",
  ];

  const [items, setItems] = useState([]);

  const [selectedItem, setSelectedItem] =
    useState("");

  const [otherItem, setOtherItem] =
    useState("");

  const [itemError, setItemError] =
    useState("");

  // ==========================================
  // FILES
  // ==========================================

  const [image, setImage] = useState(null);
  const [documents, setDocuments] = useState([]);

  // ==========================================
  // BLOCKED VEHICLE
  // ==========================================

  const [blockedVehicle, setBlockedVehicle] =
    useState(null);

  const [checkingVehicle, setCheckingVehicle] =
    useState(false);

  // ==========================================
  // LOADING
  // ==========================================

  const [loading, setLoading] =
    useState(false);

  // ==========================================
  // MESSAGE
  // ==========================================

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  // ==========================================
  // HANDLE NORMAL INPUT
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
    setError("");

    if (name === "vehicleNumber") {
      setBlockedVehicle(null);
    }
  };

  // ==========================================
  // ITEMS - SELECT CHANGE
  // ==========================================

  const handleItemSelect = (e) => {
    const value = e.target.value;

    setSelectedItem(value);

    setItemError("");

    if (value !== "Others") {
      setOtherItem("");
    }
  };

  // ==========================================
  // ADD ITEM
  // ==========================================

  const addItem = () => {
    let value = selectedItem;

    // ------------------------------------------
    // OTHERS
    // ------------------------------------------

    if (selectedItem === "Others") {
      value = otherItem.trim();

      if (!value) {
        setItemError(
          "Please enter the other item name."
        );
        return;
      }
    }

    // ------------------------------------------
    // NO ITEM SELECTED
    // ------------------------------------------

    if (!value) {
      setItemError(
        "Please select an item."
      );
      return;
    }

    // ------------------------------------------
    // DUPLICATE CHECK
    // ------------------------------------------

    const duplicate = items.some(
      (item) =>
        item.trim().toLowerCase() ===
        value.trim().toLowerCase()
    );

    if (duplicate) {
      setItemError(
        `"${value}" is already added. Please select another item.`
      );
      return;
    }

    // ------------------------------------------
    // ADD ITEM
    // ------------------------------------------

    setItems((prev) => [
      ...prev,
      value.trim(),
    ]);

    // ------------------------------------------
    // RESET ITEM SELECT
    // ------------------------------------------

    setSelectedItem("");
    setOtherItem("");
    setItemError("");

    setMessage("");
    setError("");
  };

  // ==========================================
  // REMOVE ITEM
  // ==========================================

  const removeItem = (index) => {
    setItems((prev) =>
      prev.filter((_, i) => i !== index)
    );

    setItemError("");
  };

  // ==========================================
  // CHECK BLOCKED VEHICLE
  // ==========================================

  useEffect(() => {
    const vehicleNumber =
      formData.vehicleNumber
        .trim()
        .toUpperCase();

    if (!vehicleNumber) {
      setBlockedVehicle(null);
      return;
    }

    const timer = setTimeout(() => {
      checkVehicle(vehicleNumber);
    }, 500);

    return () => clearTimeout(timer);
  }, [formData.vehicleNumber]);

  const checkVehicle = async (vehicleNumber) => {
    try {
      setCheckingVehicle(true);

      const res = await api.get(
        `/blocked-vehicles/check/${encodeURIComponent(
          vehicleNumber
        )}`
      );

      if (res.data?.blocked) {
        setBlockedVehicle(
          res.data.vehicle
        );
      } else {
        setBlockedVehicle(null);
      }
    } catch (err) {
      console.log(
        "Vehicle Check Error:",
        err
      );

      setBlockedVehicle(null);
    } finally {
      setCheckingVehicle(false);
    }
  };

  // ==========================================
  // LORRY IMAGE UPLOAD
  // ==========================================

  const handleImageChange = (e) => {
    const file =
      e.target.files?.[0];

    if (!file) {
      setImage(null);
      return;
    }

    setImage(file);
  };

  // ==========================================
  // DOCUMENT UPLOAD - MULTIPLE FILES
  // ==========================================

  const handleDocumentsChange = (e) => {
    const files = Array.from(
      e.target.files || []
    );

    setDocuments(files);
  };

  // ==========================================
  // REMOVE DOCUMENT
  // ==========================================

  const removeDocument = (index) => {
    setDocuments((prev) =>
      prev.filter(
        (_, i) => i !== index
      )
    );
  };

  // ==========================================
  // SUBMIT BOOKING
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    // ========================================
    // BLOCKED VEHICLE
    // ========================================

    if (blockedVehicle) {
      setError(
        "This vehicle is blocked and cannot be used for booking."
      );
      return;
    }

    // ========================================
    // VALID ITEMS
    // ========================================

    const validItems = items
      .map((item) => item.trim())
      .filter(
        (item) => item !== ""
      );

    // ========================================
    // ITEM VALIDATION
    // ========================================

    if (validItems.length === 0) {
      setItemError(
        "Please add at least one item."
      );
      return;
    }

    // ========================================
    // BASIC VALIDATION
    // ========================================

    if (!formData.partyName.trim()) {
      setError(
        "Please enter Party Name."
      );
      return;
    }

    if (!formData.from.trim()) {
      setError(
        "Please enter From location."
      );
      return;
    }

    if (!formData.to.trim()) {
      setError(
        "Please enter To location."
      );
      return;
    }

    if (!formData.vehicleNumber.trim()) {
      setError(
        "Please enter Vehicle Number."
      );
      return;
    }

    if (!formData.lorryRent) {
      setError(
        "Please enter Lorry Rent."
      );
      return;
    }

    if (!formData.driverCell.trim()) {
      setError(
        "Please enter Driver Mobile."
      );
      return;
    }

    if (!formData.ownerCell.trim()) {
      setError(
        "Please enter Owner Mobile."
      );
      return;
    }

    try {
      setLoading(true);

      // ========================================
      // FORM DATA
      // ========================================

      const data = new FormData();

      data.append(
        "partyName",
        formData.partyName
      );

      data.append(
        "from",
        formData.from
      );

      data.append(
        "to",
        formData.to
      );

      data.append(
        "vehicleNumber",
        formData.vehicleNumber
          .trim()
          .toUpperCase()
      );

      // ========================================
      // MULTIPLE ITEMS
      // ========================================

      data.append(
        "items",
        JSON.stringify(
          validItems
        )
      );

      // ========================================
      // PAYMENT
      // ========================================

      data.append(
        "lorryRent",
        formData.lorryRent
      );

      data.append(
        "loadingCharges",
        formData.loadingCharges ||
          0
      );

      data.append(
        "unloadingCharges",
        formData.unloadingCharges ||
          0
      );

      data.append(
        "advance",
        formData.advance || 0
      );

      // MANUAL BALANCE

      data.append(
        "balance",
        formData.balance || 0
      );

      // ========================================
      // CONTACT
      // ========================================

      data.append(
        "driverName",
        formData.driverName
      );

      data.append(
        "driverCell",
        formData.driverCell
      );

      data.append(
        "ownerName",
        formData.ownerName
      );

      data.append(
        "ownerCell",
        formData.ownerCell
      );

      data.append(
        "recommendCell",
        formData.recommendCell
      );

      data.append(
        "commission",
        formData.commission || 0
      );

      // ========================================
      // DELIVERY
      // ========================================

      data.append(
        "deliveryDate",
        formData.deliveryDate
      );

      data.append(
        "deliveryTime",
        formData.deliveryTime
      );

      // ========================================
      // LORRY IMAGE
      // ========================================

      if (image) {
        data.append(
          "image",
          image
        );
      }

      // ========================================
      // COMPANY DOCUMENTS
      // ========================================

      documents.forEach((file) => {
        data.append(
          "documents",
          file
        );
      });

      // ========================================
      // API
      // ========================================

      await api.post(
        "/bookings",
        data
      );

      setMessage(
        "✅ Booking Created Successfully!"
      );

      // ========================================
      // RESET
      // ========================================

      setFormData({
        partyName: "",
        from: "",
        to: "",
        vehicleNumber: "",

        lorryRent: "",
        loadingCharges: "",
        unloadingCharges: "",
        advance: "",
        balance: "",

        driverName: "",
        driverCell: "",

        ownerName: "",
        ownerCell: "",

        recommendCell: "",

        commission: "",

        deliveryDate: "",
        deliveryTime: "",
      });

      setItems([]);
      setSelectedItem("");
      setOtherItem("");
      setItemError("");

      setImage(null);
      setDocuments([]);
      setBlockedVehicle(null);

      // ========================================
      // CLEAR FILE INPUTS
      // ========================================

      const imageInput =
        document.getElementById(
          "bookingImage"
        );

      const documentInput =
        document.getElementById(
          "bookingDocuments"
        );

      if (imageInput) {
        imageInput.value = "";
      }

      if (documentInput) {
        documentInput.value = "";
      }

      // ========================================
      // GO TO BOOKING LIST
      // ========================================

      setTimeout(() => {
        navigate("/bookings");
      }, 1000);

    } catch (err) {
      console.log(
        "Create Booking Error:",
        err
      );

      setError(
        err.response?.data?.message ||
          "Unable to create booking."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // RESET FORM
  // ==========================================

  const handleReset = () => {
    setFormData({
      partyName: "",
      from: "",
      to: "",
      vehicleNumber: "",

      lorryRent: "",
      loadingCharges: "",
      unloadingCharges: "",
      advance: "",
      balance: "",

      driverName: "",
      driverCell: "",

      ownerName: "",
      ownerCell: "",

      recommendCell: "",

      commission: "",

      deliveryDate: "",
      deliveryTime: "",
    });

    setItems([]);
    setSelectedItem("");
    setOtherItem("");
    setItemError("");

    setImage(null);
    setDocuments([]);
    setBlockedVehicle(null);

    setMessage("");
    setError("");

    const imageInput =
      document.getElementById(
        "bookingImage"
      );

    const documentInput =
      document.getElementById(
        "bookingDocuments"
      );

    if (imageInput) {
      imageInput.value = "";
    }

    if (documentInput) {
      documentInput.value = "";
    }
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <DashboardLayout>

      <div
        style={{
          background: "#eef3f8",
          minHeight: "100vh",
          padding: "25px",
        }}
      >

        <div
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
          }}
        >

          {/* =====================================
              HEADER
          ===================================== */}

          <div
            style={{
              background:
                "linear-gradient(135deg, #07549a, #176fc1)",
              color: "#fff",
              padding: "20px 25px",
              borderRadius:
                "12px 12px 0 0",
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
            }}
          >

            <div>

              <h2
                style={{
                  margin: 0,
                  fontWeight: "800",
                }}
              >
                🚛 Add New Booking
              </h2>

              <p
                style={{
                  margin:
                    "5px 0 0",
                  opacity: 0.9,
                }}
              >
                VEL TRANSPORT
              </p>

            </div>

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/bookings"
                )
              }
              style={{
                border: "none",
                background: "#fff",
                color: "#07549a",
                padding:
                  "9px 16px",
                borderRadius: "7px",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              ← View Bookings
            </button>

          </div>

          {/* =====================================
              FORM CARD
          ===================================== */}

          <div
            style={{
              background: "#fff",
              padding: "30px",
              borderRadius:
                "0 0 12px 12px",
              boxShadow:
                "0 5px 20px rgba(0,0,0,0.08)",
            }}
          >

            {/* SUCCESS */}

            {message && (
              <div
                style={{
                  background: "#e8f5e9",
                  color: "#2e7d32",
                  border:
                    "1px solid #a5d6a7",
                  padding:
                    "12px 15px",
                  borderRadius: "7px",
                  marginBottom:
                    "20px",
                  fontWeight: "700",
                }}
              >
                {message}
              </div>
            )}

            {/* ERROR */}

            {error && (
              <div
                style={{
                  background: "#ffebee",
                  color: "#c62828",
                  border:
                    "1px solid #ef9a9a",
                  padding:
                    "12px 15px",
                  borderRadius: "7px",
                  marginBottom:
                    "20px",
                  fontWeight: "700",
                }}
              >
                {error}
              </div>
            )}

            <form
              onSubmit={
                handleSubmit
              }
            >

              {/* =================================
                  PARTY DETAILS
              ================================= */}

              <SectionTitle
                title="1. PARTY & ROUTE DETAILS"
              />

              <div className="form-grid">

                <InputField
                  label="Party Name *"
                  name="partyName"
                  value={
                    formData.partyName
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter party name"
                />

                <InputField
                  label="Vehicle Number *"
                  name="vehicleNumber"
                  value={
                    formData.vehicleNumber
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="TN 38 AB 1234"
                />

                <InputField
                  label="From *"
                  name="from"
                  value={
                    formData.from
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="From location"
                />

                <InputField
                  label="To *"
                  name="to"
                  value={
                    formData.to
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="To location"
                />

                {/* =================================
                    ITEMS
                ================================= */}

                <div
                  style={{
                    gridColumn:
                      "1 / -1",
                  }}
                >

                  <label
                    style={labelStyle}
                  >
                    Items *
                  </label>

                  <div
                    style={{
                      border:
                        "1px solid #cbd5e1",
                      borderRadius:
                        "7px",
                      background:
                        "#fff",
                      padding: "10px",
                      boxSizing:
                        "border-box",
                    }}
                  >

                    {/* ADDED ITEMS */}

                    {items.map(
                      (item, index) => (
                        <div
                          key={index}
                          style={{
                            display:
                              "flex",
                            alignItems:
                              "center",
                            justifyContent:
                              "space-between",
                            gap: "10px",
                            padding:
                              "9px 10px",
                            marginBottom:
                              "8px",
                            background:
                              "#f8fafc",
                            border:
                              "1px solid #e2e8f0",
                            borderRadius:
                              "6px",
                          }}
                        >

                          <span
                            style={{
                              fontSize:
                                "14px",
                              color:
                                "#334155",
                              fontWeight:
                                "600",
                              wordBreak:
                                "break-word",
                              flex: 1,
                            }}
                          >
                            {item}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              removeItem(
                                index
                              )
                            }
                            style={{
                              border:
                                "none",
                              background:
                                "#fee2e2",
                              color:
                                "#b91c1c",
                              width:
                                "30px",
                              height:
                                "30px",
                              borderRadius:
                                "5px",
                              fontWeight:
                                "800",
                              cursor:
                                "pointer",
                              flexShrink:
                                0,
                              fontSize:
                                "17px",
                            }}
                          >
                            ✕
                          </button>

                        </div>
                      )
                    )}

                    {/* NEXT ITEM SELECTOR */}

                    <div
                      style={{
                        display:
                          "flex",
                        gap: "10px",
                        alignItems:
                          "stretch",
                        marginTop:
                          items.length > 0
                            ? "4px"
                            : "0",
                      }}
                    >

                      <select
                        value={
                          selectedItem
                        }
                        onChange={
                          handleItemSelect
                        }
                        style={{
                          flex: 1,
                          minWidth: 0,
                          height:
                            "46px",
                          padding:
                            "0 12px",
                          border:
                            "1px solid #cbd5e1",
                          borderRadius:
                            "7px",
                          fontSize:
                            "14px",
                          color:
                            selectedItem
                              ? "#334155"
                              : "#94a3b8",
                          background:
                            "#fff",
                          outline:
                            "none",
                          cursor:
                            "pointer",
                        }}
                      >

                        <option
                          value=""
                        >
                          Select Item
                        </option>

                        {itemOptions.map(
                          (item) => (
                            <option
                              key={
                                item
                              }
                              value={
                                item
                              }
                            >
                              {item}
                            </option>
                          )
                        )}

                      </select>

                      <button
                        type="button"
                        onClick={
                          addItem
                        }
                        style={{
                          border:
                            "none",
                          background:
                            "#07549a",
                          color:
                            "#fff",
                          padding:
                            "0 18px",
                          borderRadius:
                            "7px",
                          fontSize:
                            "14px",
                          fontWeight:
                            "700",
                          cursor:
                            "pointer",
                          whiteSpace:
                            "nowrap",
                        }}
                      >
                        + Add Item
                      </button>

                    </div>

                    {/* OTHERS INPUT */}

                    {selectedItem ===
                      "Others" && (
                      <div
                        style={{
                          marginTop:
                            "10px",
                        }}
                      >

                        <input
                          type="text"
                          value={
                            otherItem
                          }
                          onChange={(e) => {
                            setOtherItem(
                              e.target
                                .value
                            );
                            setItemError("");
                          }}
                          placeholder="Enter other item name"
                          style={{
                            width: "100%",
                            boxSizing:
                              "border-box",
                            height:
                              "46px",
                            padding:
                              "0 12px",
                            border:
                              "1px solid #cbd5e1",
                            borderRadius:
                              "7px",
                            fontSize:
                              "14px",
                            outline:
                              "none",
                          }}
                        />

                      </div>
                    )}

                    {/* RED DUPLICATE / ITEM ERROR */}

                    {itemError && (
                      <div
                        style={{
                          marginTop:
                            "10px",
                          padding:
                            "9px 12px",
                          background:
                            "#fff1f2",
                          border:
                            "1px solid #fecaca",
                          color:
                            "#dc2626",
                          borderRadius:
                            "6px",
                          fontSize:
                            "13px",
                          fontWeight:
                            "700",
                        }}
                      >
                        ⚠️ {itemError}
                      </div>
                    )}

                  </div>

                  <div
                    style={{
                      marginTop:
                        "7px",
                      fontSize:
                        "12px",
                      color:
                        "#64748b",
                    }}
                  >
                    Select an item and
                    click{" "}
                    <strong>
                      + Add Item
                    </strong>
                    . Add the next
                    item from the new
                    box.
                  </div>

                </div>

              </div>

              {/* =================================
                  BLOCKED VEHICLE WARNING
              ================================= */}

              {checkingVehicle && (
                <div
                  style={{
                    marginTop: "15px",
                    background:
                      "#fff8e1",
                    color:
                      "#8a6500",
                    padding:
                      "12px 15px",
                    borderRadius:
                      "7px",
                    border:
                      "1px solid #ffe082",
                    fontWeight:
                      "600",
                  }}
                >
                  🔍 Checking vehicle
                  status...
                </div>
              )}

              {blockedVehicle && (
                <div
                  style={{
                    marginTop:
                      "18px",
                    background:
                      "#fff1f2",
                    border:
                      "2px solid #dc2626",
                    borderRadius:
                      "10px",
                    padding: "18px",
                    color:
                      "#991b1b",
                  }}
                >

                  <div
                    style={{
                      fontSize:
                        "19px",
                      fontWeight:
                        "800",
                      marginBottom:
                        "10px",
                    }}
                  >
                    🚫 VEHICLE BLOCKED
                  </div>

                  <div
                    style={{
                      fontSize:
                        "15px",
                      marginBottom:
                        "6px",
                    }}
                  >
                    <strong>
                      {formData.vehicleNumber
                        .trim()
                        .toUpperCase()}
                    </strong>{" "}
                    is currently
                    blocked.
                  </div>

                  <div
                    style={{
                      marginTop:
                        "12px",
                    }}
                  >
                    <strong>
                      Reason:
                    </strong>{" "}
                    {blockedVehicle.reason ||
                      "Not specified"}
                  </div>

                  <div
                    style={{
                      marginTop:
                        "7px",
                    }}
                  >
                    <strong>
                      Blocked Date:
                    </strong>{" "}
                    {blockedVehicle
                      .blockedDate
                      ? new Date(
                          blockedVehicle
                            .blockedDate
                        ).toLocaleDateString(
                          "en-IN"
                        )
                      : "-"}
                  </div>

                  <div
                    style={{
                      marginTop:
                        "14px",
                      fontWeight:
                        "800",
                    }}
                  >
                    ⚠️ This vehicle
                    cannot be used
                    for booking.
                  </div>

                </div>
              )}

              {/* =================================
                  PAYMENT
              ================================= */}

              <div
                style={{
                  marginTop: "30px",
                }}
              >

                <SectionTitle
                  title="2. PAYMENT DETAILS"
                />

                <div className="form-grid">

                  {/* 1. LOADING */}

                  <InputField
                    label="Loading Charges"
                    name="loadingCharges"
                    type="number"
                    value={
                      formData.loadingCharges
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="0"
                  />

                  {/* 2. UNLOADING */}

                  <InputField
                    label="Unloading Charges"
                    name="unloadingCharges"
                    type="number"
                    value={
                      formData.unloadingCharges
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="0"
                  />

                  {/* 3. LORRY RENT */}

                  <InputField
                    label="Lorry Rent *"
                    name="lorryRent"
                    type="number"
                    value={
                      formData.lorryRent
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="0"
                  />

                  {/* 4. ADVANCE */}

                  <InputField
                    label="Advance"
                    name="advance"
                    type="number"
                    value={
                      formData.advance
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="0"
                  />

                  {/* 5. BALANCE */}

                  <InputField
                    label="Balance"
                    name="balance"
                    type="number"
                    value={
                      formData.balance
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="0"
                  />

                  {/* 6. COMMISSION */}

                  <InputField
                    label="Commission"
                    name="commission"
                    type="number"
                    value={
                      formData.commission
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="0"
                  />

                </div>

              </div>

              {/* =================================
                  CONTACT DETAILS
              ================================= */}

              <div
                style={{
                  marginTop: "30px",
                }}
              >

                <SectionTitle
                  title="3. CONTACT DETAILS"
                />

                <div className="form-grid">

                  <InputField
                    label="Driver Name"
                    name="driverName"
                    value={
                      formData.driverName
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Driver name"
                  />

                  <InputField
                    label="Driver Mobile *"
                    name="driverCell"
                    value={
                      formData.driverCell
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Driver mobile"
                  />

                  <InputField
                    label="Owner Name"
                    name="ownerName"
                    value={
                      formData.ownerName
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Owner name"
                  />

                  <InputField
                    label="Owner Mobile *"
                    name="ownerCell"
                    value={
                      formData.ownerCell
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Owner mobile"
                  />

                  <InputField
                    label="Recommend Mobile"
                    name="recommendCell"
                    value={
                      formData.recommendCell
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Recommend mobile"
                  />

                </div>

              </div>

              {/* =================================
                  DELIVERY
              ================================= */}

              <div
                style={{
                  marginTop: "30px",
                }}
              >

                <SectionTitle
                  title="4. DELIVERY DETAILS"
                />

                <div className="form-grid">

                  <InputField
                    label="Delivery Date"
                    name="deliveryDate"
                    type="date"
                    value={
                      formData.deliveryDate
                    }
                    onChange={
                      handleChange
                    }
                  />

                  <InputField
                    label="Delivery Time"
                    name="deliveryTime"
                    type="time"
                    value={
                      formData.deliveryTime
                    }
                    onChange={
                      handleChange
                    }
                  />

                </div>

              </div>

              {/* =================================
                  LORRY IMAGE
              ================================= */}

              <div
                style={{
                  marginTop:
                    "30px",
                }}
              >

                <SectionTitle
                  title="5. LORRY IMAGE"
                />

                <div
                  style={{
                    padding:
                      "20px",
                    border:
                      "1px solid #d8e0e8",
                    borderTop:
                      "none",
                  }}
                >

                  <label
                    style={labelStyle}
                  >
                    Upload Lorry Image
                  </label>

                  <input
                    id="bookingImage"
                    type="file"
                    accept="image/*"
                    onChange={
                      handleImageChange
                    }
                    style={{
                      width: "100%",
                      padding:
                        "10px",
                      border:
                        "1px solid #d5dce3",
                      borderRadius:
                        "7px",
                    }}
                  />

                  {image && (
                    <div
                      style={{
                        marginTop:
                          "12px",
                        color:
                          "#16803c",
                        fontWeight:
                          "600",
                      }}
                    >
                      ✅{" "}
                      {image.name}
                    </div>
                  )}

                </div>

              </div>

              {/* =================================
                  DOCUMENTS
              ================================= */}

              <div
                style={{
                  marginTop:
                    "30px",
                }}
              >

                <SectionTitle
                  title="6. COMPANY DOCUMENTS (OPTIONAL)"
                />

                <div
                  style={{
                    padding:
                      "20px",
                    border:
                      "1px solid #d8e0e8",
                    borderTop:
                      "none",
                  }}
                >

                  <label
                    style={labelStyle}
                  >
                    Upload License /
                    RC / Insurance /
                    Permit / Other
                    Documents
                  </label>

                  <input
                    id="bookingDocuments"
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png,.webp"
                    onChange={
                      handleDocumentsChange
                    }
                    style={{
                      width: "100%",
                      padding:
                        "10px",
                      border:
                        "1px solid #d5dce3",
                      borderRadius:
                        "7px",
                    }}
                  />

                  <p
                    style={{
                      marginTop:
                        "8px",
                      fontSize:
                        "12px",
                      color:
                        "#777",
                    }}
                  >
                    Documents are
                    optional. You
                    can upload
                    multiple files.
                  </p>

                  {documents.length >
                    0 && (
                    <div
                      style={{
                        marginTop:
                          "15px",
                      }}
                    >

                      {documents.map(
                        (file, index) => (
                          <div
                            key={index}
                            style={{
                              display:
                                "flex",
                              justifyContent:
                                "space-between",
                              alignItems:
                                "center",
                              background:
                                "#f8fafc",
                              border:
                                "1px solid #e2e8f0",
                              padding:
                                "9px 12px",
                              borderRadius:
                                "6px",
                              marginBottom:
                                "8px",
                              gap:
                                "10px",
                            }}
                          >

                            <span
                              style={{
                                fontSize:
                                  "13px",
                                wordBreak:
                                  "break-word",
                              }}
                            >
                              📄{" "}
                              {file.name}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                removeDocument(
                                  index
                                )
                              }
                              style={{
                                border:
                                  "none",
                                background:
                                  "#fee2e2",
                                color:
                                  "#b91c1c",
                                padding:
                                  "5px 9px",
                                borderRadius:
                                  "5px",
                                cursor:
                                  "pointer",
                                fontWeight:
                                  "700",
                                flexShrink:
                                  0,
                              }}
                            >
                              Remove
                            </button>

                          </div>
                        )
                      )}

                    </div>
                  )}

                </div>

              </div>

              {/* =================================
                  BUTTONS
              ================================= */}

              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "flex-end",
                  gap: "12px",
                  marginTop:
                    "35px",
                  paddingTop:
                    "20px",
                  borderTop:
                    "1px solid #e2e8f0",
                }}
              >

                <button
                  type="button"
                  onClick={
                    handleReset
                  }
                  disabled={loading}
                  style={{
                    border:
                      "1px solid #94a3b8",
                    background:
                      "#fff",
                    color:
                      "#475569",
                    padding:
                      "11px 22px",
                    borderRadius:
                      "7px",
                    fontWeight:
                      "700",
                    cursor:
                      "pointer",
                  }}
                >
                  Reset
                </button>

                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      "/bookings"
                    )
                  }
                  disabled={loading}
                  style={{
                    border:
                      "none",
                    background:
                      "#64748b",
                    color:
                      "#fff",
                    padding:
                      "11px 22px",
                    borderRadius:
                      "7px",
                    fontWeight:
                      "700",
                    cursor:
                      "pointer",
                  }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={
                    loading ||
                    checkingVehicle ||
                    !!blockedVehicle
                  }
                  style={{
                    border:
                      "none",
                    background:
                      blockedVehicle
                        ? "#9ca3af"
                        : "#07549a",
                    color:
                      "#fff",
                    padding:
                      "11px 25px",
                    borderRadius:
                      "7px",
                    fontWeight:
                      "800",
                    cursor:
                      blockedVehicle ||
                      loading ||
                      checkingVehicle
                        ? "not-allowed"
                        : "pointer",
                    opacity:
                      blockedVehicle ||
                      loading ||
                      checkingVehicle
                        ? 0.7
                        : 1,
                  }}
                >
                  {loading
                    ? "Creating Booking..."
                    : blockedVehicle
                    ? "🚫 Vehicle Blocked"
                    : "✓ Create Booking"}
                </button>

              </div>

            </form>

          </div>

        </div>

      </div>

      {/* =========================================
          RESPONSIVE STYLE
      ========================================= */}

      <style>
        {`
          .form-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 18px;
            padding: 20px;
            border: 1px solid #d8e0e8;
            border-top: none;
          }

          @media (max-width: 700px) {
            .form-grid {
              grid-template-columns: 1fr;
            }
          }
        `}
      </style>

    </DashboardLayout>
  );
};

// =================================================
// SECTION TITLE
// =================================================

const SectionTitle = ({
  title,
}) => {
  return (
    <div
      style={{
        background:
          "linear-gradient(90deg, #07549a, #176fc1)",
        color: "#fff",
        padding:
          "11px 15px",
        fontSize: "15px",
        fontWeight: "800",
        borderRadius:
          "6px 6px 0 0",
        letterSpacing: "0.3px",
      }}
    >
      {title}
    </div>
  );
};

// =================================================
// INPUT FIELD
// =================================================

const InputField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
}) => {
  return (
    <div>

      <label
        style={labelStyle}
      >
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={inputStyle}
      />

    </div>
  );
};

// =================================================
// STYLES
// =================================================

const labelStyle = {
  display: "block",
  marginBottom: "7px",
  fontSize: "13px",
  fontWeight: "700",
  color: "#334155",
};

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  padding: "10px 12px",
  border:
    "1px solid #cbd5e1",
  borderRadius: "7px",
  fontSize: "14px",
  outline: "none",
  background: "#fff",
};

export default BookingForm;
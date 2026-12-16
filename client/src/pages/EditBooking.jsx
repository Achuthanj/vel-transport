
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

const EditBooking = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // ==========================================
  // BACKEND URL
  // ==========================================

  const SERVER_URL = "http://localhost:5000";

  // ==========================================
  // BOOKING STATE
  // ==========================================

  const [booking, setBooking] = useState({
    partyName: "",
    from: "",
    to: "",
    vehicleNumber: "",

    driverName: "",
    driverCell: "",

    ownerName: "",
    ownerCell: "",

    recommendCell: "",

    items: "",

    lorryRent: "",
    loadingCharges: "",
    unloadingCharges: "",
    advance: "",
    commission: "",
    balance: "",

    deliveryDate: "",
    deliveryTime: "",
  });

  // ==========================================
  // IMAGE STATES
  // ==========================================

  const [existingImage, setExistingImage] =
    useState("");

  const [selectedImage, setSelectedImage] =
    useState(null);

  const [imagePreview, setImagePreview] =
    useState("");

  // ==========================================
  // DOCUMENT STATES
  // ==========================================

  const [documents, setDocuments] = useState([]);

  const [newDocuments, setNewDocuments] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  // ==========================================
  // FETCH BOOKING
  // ==========================================

  useEffect(() => {
    fetchBooking();
  }, [id]);

  const fetchBooking = async () => {
    try {
      setLoading(true);

      const res = await api.get(
        `/bookings/${id}`
      );

      const data = res.data.booking;

      console.log(
        "EDIT BOOKING DATA:",
        data
      );

      setBooking({
        partyName:
          data.partyName || "",

        from:
          data.from || "",

        to:
          data.to || "",

        vehicleNumber:
          data.vehicleNumber || "",

        driverName:
          data.driverName || "",

        driverCell:
          data.driverCell || "",

        ownerName:
          data.ownerName || "",

        ownerCell:
          data.ownerCell || "",

        recommendCell:
          data.recommendCell || "",

        items:
          data.items || "",

        lorryRent:
          data.lorryRent ?? "",

        loadingCharges:
          data.loadingCharges ?? "",

        unloadingCharges:
          data.unloadingCharges ?? "",

        advance:
          data.advance ?? "",

        commission:
          data.commission ?? "",

        balance:
          data.balance ?? "",

        deliveryDate:
          data.deliveryDate
            ? String(
                data.deliveryDate
              ).substring(0, 10)
            : "",

        deliveryTime:
          data.deliveryTime || "",
      });

      // ========================================
      // EXISTING IMAGE
      // ========================================

      if (data.image) {
        const imageValue =
          extractFileValue(
            data.image
          );

        const imageUrl =
          getFileUrl(imageValue);

        setExistingImage(
          imageUrl
        );

        setImagePreview(
          imageUrl
        );
      }

      // ========================================
      // EXISTING DOCUMENTS
      // ========================================

      const existingDocs = [];

      if (data.license) {
        existingDocs.push({
          field: "license",
          title:
            "Vehicle License",
          file:
            data.license,
        });
      }

      if (data.rcBook) {
        existingDocs.push({
          field: "rcBook",
          title: "RC Book",
          file:
            data.rcBook,
        });
      }

      if (data.insurance) {
        existingDocs.push({
          field: "insurance",
          title: "Insurance",
          file:
            data.insurance,
        });
      }

      if (data.pollution) {
        existingDocs.push({
          field: "pollution",
          title:
            "Pollution Certificate",
          file:
            data.pollution,
        });
      }

      if (data.permit) {
        existingDocs.push({
          field: "permit",
          title: "Permit",
          file:
            data.permit,
        });
      }

      // Dynamic documents array

      if (
        Array.isArray(
          data.documents
        )
      ) {
        data.documents.forEach(
          (doc, index) => {
            existingDocs.push({
              field:
                "documents",
              title:
                doc.name ||
                doc.title ||
                doc.documentName ||
                `Uploaded Document ${
                  index + 1
                }`,
              file: doc,
              index,
            });
          }
        );
      }

      setDocuments(
        existingDocs
      );

    } catch (err) {
      console.error(
        "Fetch Booking Error:",
        err
      );

      alert(
        "Unable to load booking details."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // EXTRACT FILE VALUE
  // ==========================================

  const extractFileValue = (
    file
  ) => {
    if (!file) return "";

    if (
      typeof file ===
      "string"
    ) {
      return file;
    }

    if (
      typeof file ===
      "object"
    ) {
      return (
        file.url ||
        file.fileUrl ||
        file.fileURL ||
        file.path ||
        file.filePath ||
        file.file ||
        file.filename ||
        file.fileName ||
        file.originalname ||
        file.originalName ||
        file.name ||
        file.document ||
        file.documentUrl ||
        file.documentURL ||
        ""
      );
    }

    return "";
  };

  // ==========================================
  // GET FILE URL
  // ==========================================

  const getFileUrl = (
    file
  ) => {
    const extracted =
      extractFileValue(file);

    if (!extracted) {
      return "";
    }

    let filePath =
      String(
        extracted
      ).trim();

    if (!filePath) {
      return "";
    }

    // Already complete URL

    if (
      filePath.startsWith(
        "http://"
      ) ||
      filePath.startsWith(
        "https://"
      )
    ) {
      return filePath;
    }

    // Remove starting slash

    filePath =
      filePath.replace(
        /^\/+/,
        ""
      );

    // uploads/filename

    if (
      filePath.startsWith(
        "uploads/"
      )
    ) {
      return `${SERVER_URL}/${filePath}`;
    }

    // api/uploads/filename

    if (
      filePath.startsWith(
        "api/uploads/"
      )
    ) {
      return `${SERVER_URL}/${filePath}`;
    }

    // filename only

    return `${SERVER_URL}/uploads/${filePath}`;
  };

  // ==========================================
  // GET FILE NAME
  // ==========================================

  const getFileName = (
    file
  ) => {
    const extracted =
      extractFileValue(file);

    if (!extracted) {
      return "Uploaded-Document";
    }

    const cleanPath =
      String(extracted)
        .split("?")[0]
        .split("#")[0];

    const fileName =
      cleanPath
        .split("/")
        .pop()
        .split("\\")
        .pop();

    return (
      fileName ||
      "Uploaded-Document"
    );
  };

  // ==========================================
  // HANDLE TEXT / NUMBER / DATE / TIME
  // ==========================================

  const handleChange = (
    e
  ) => {
    const {
      name,
      value,
    } = e.target;

    setBooking(
      (prev) => ({
        ...prev,
        [name]: value,
      })
    );
  };

  // ==========================================
  // IMAGE CHANGE
  // ==========================================

  const handleImageChange = (
    e
  ) => {
    const file =
      e.target.files?.[0];

    if (!file) {
      return;
    }

    // Image validation

    if (
      !file.type.startsWith(
        "image/"
      )
    ) {
      alert(
        "Please select a valid image file."
      );

      e.target.value = "";
      return;
    }

    // Size validation - 5 MB

    if (
      file.size >
      5 * 1024 * 1024
    ) {
      alert(
        "Image size should be less than 5 MB."
      );

      e.target.value = "";
      return;
    }

    setSelectedImage(
      file
    );

    const previewUrl =
      URL.createObjectURL(
        file
      );

    setImagePreview(
      previewUrl
    );
  };

  // ==========================================
  // REMOVE NEW IMAGE
  // ==========================================

  const removeSelectedImage =
    () => {
      setSelectedImage(
        null
      );

      setImagePreview(
        existingImage
      );

      const input =
        document.getElementById(
          "bookingImage"
        );

      if (input) {
        input.value = "";
      }
    };

  // ==========================================
  // DOCUMENT CHANGE
  // ==========================================

  const handleDocumentChange =
    (
      e,
      field,
      index = null
    ) => {
      const file =
        e.target.files?.[0];

      if (!file) {
        return;
      }

      const maxSize =
        10 * 1024 * 1024;

      if (
        file.size >
        maxSize
      ) {
        alert(
          "Document size should be less than 10 MB."
        );

        e.target.value = "";
        return;
      }

      setNewDocuments(
        (prev) => {
          const updated =
            [...prev];

          updated.push({
            field,
            index,
            file,
          });

          return updated;
        }
      );
    };

  // ==========================================
  // REMOVE DOCUMENT FROM NEW FILE LIST
  // ==========================================

  const removeNewDocument =
    (
      field,
      index
    ) => {
      setNewDocuments(
        (prev) =>
          prev.filter(
            (doc) =>
              !(
                doc.field ===
                  field &&
                doc.index ===
                  index
              )
          )
      );
    };

  // ==========================================
  // SUBMIT UPDATE
  // ==========================================

  const handleSubmit = async (
    e
  ) => {
    e.preventDefault();

    if (saving) {
      return;
    }

    try {
      setSaving(true);

      // ========================================
      // FORM DATA
      // ========================================

      const formData =
        new FormData();

      // ========================================
      // ALL BOOKING FIELDS
      // ========================================

      Object.keys(
        booking
      ).forEach(
        (key) => {
          formData.append(
            key,
            booking[key] ??
              ""
          );
        }
      );

      // ========================================
      // IMAGE
      // ========================================

      if (selectedImage) {
        formData.append(
          "image",
          selectedImage
        );
      }

      // ========================================
      // DOCUMENTS
      // ========================================

      newDocuments.forEach(
        (doc) => {
          if (
            doc.file
          ) {
            if (
              doc.field ===
              "documents"
            ) {
              formData.append(
                "documents",
                doc.file
              );
            } else {
              formData.append(
                doc.field,
                doc.file
              );
            }
          }
        }
      );

      // ========================================
      // DEBUG
      // ========================================

      for (
        const pair of formData.entries()
      ) {
        console.log(
          "FORM DATA:",
          pair[0],
          pair[1]
        );
      }

      // ========================================
      // UPDATE API
      // ========================================

      await api.put(
        `/bookings/${id}`,
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      alert(
        "Booking Updated Successfully"
      );

      navigate(
        "/bookings"
      );

    } catch (err) {
      console.error(
        "Update Booking Error:",
        err
      );

      console.error(
        "Backend Response:",
        err.response?.data
      );

      alert(
        err.response?.data
          ?.message ||
          "Update Failed"
      );
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <DashboardLayout>
        <div
          style={{
            textAlign:
              "center",
            padding:
              "60px",
            fontSize:
              "20px",
            fontWeight:
              "600",
          }}
        >
          Loading Booking Details...
        </div>
      </DashboardLayout>
    );
  }

  // ==========================================
  // RETURN
  // ==========================================

  return (
    <DashboardLayout>

      <div
        style={{
          padding:
            "25px",
          background:
            "#eef3f8",
          minHeight:
            "100vh",
        }}
      >

        <div
          style={{
            maxWidth:
              "1050px",
            margin:
              "0 auto",
          }}
        >

          {/* =====================================
              HEADER
          ====================================== */}

          <div
            style={{
              background:
                "#07549a",
              color:
                "#fff",
              padding:
                "18px 22px",
              borderRadius:
                "8px 8px 0 0",
              display:
                "flex",
              justifyContent:
                "space-between",
              alignItems:
                "center",
            }}
          >

            <div>

              <h2
                style={{
                  margin:
                    "0",
                  fontWeight:
                    "800",
                }}
              >
                Edit Booking
              </h2>

              <div
                style={{
                  marginTop:
                    "5px",
                  fontSize:
                    "13px",
                  opacity:
                    0.9,
                }}
              >
                Update booking details, image and documents
              </div>

            </div>

            <button
              type="button"
              onClick={() =>
                navigate(
                  "/bookings"
                )
              }
              style={{
                border:
                  "1px solid rgba(255,255,255,0.5)",
                background:
                  "transparent",
                color:
                  "#fff",
                padding:
                  "9px 16px",
                borderRadius:
                  "6px",
                cursor:
                  "pointer",
                fontWeight:
                  "600",
              }}
            >
              ← Back
            </button>

          </div>

          {/* =====================================
              FORM
          ====================================== */}

          <form
            onSubmit={
              handleSubmit
            }
            style={{
              background:
                "#fff",
              padding:
                "28px",
              borderRadius:
                "0 0 8px 8px",
              boxShadow:
                "0 4px 15px rgba(0,0,0,0.08)",
            }}
          >

            {/* =================================
                1. BOOKING INFORMATION
            ================================= */}

            <SectionTitle
              title="1. BOOKING INFORMATION"
            />

            <div
              style={{
                display:
                  "grid",
                gridTemplateColumns:
                  "repeat(2, 1fr)",
                gap:
                  "18px",
                marginBottom:
                  "25px",
              }}
            >

              <InputField
                label="Party Name"
                name="partyName"
                value={
                  booking.partyName
                }
                onChange={
                  handleChange
                }
              />

              <InputField
                label="Vehicle Number"
                name="vehicleNumber"
                value={
                  booking.vehicleNumber
                }
                onChange={
                  handleChange
                }
              />

              <InputField
                label="From"
                name="from"
                value={
                  booking.from
                }
                onChange={
                  handleChange
                }
              />

              <InputField
                label="To"
                name="to"
                value={
                  booking.to
                }
                onChange={
                  handleChange
                }
              />

              <InputField
                label="Items"
                name="items"
                value={
                  booking.items
                }
                onChange={
                  handleChange
                }
                fullWidth
              />

            </div>

            {/* =================================
                2. CONTACT DETAILS
            ================================= */}

            <SectionTitle
              title="2. CONTACT DETAILS"
            />

            <div
              style={{
                display:
                  "grid",
                gridTemplateColumns:
                  "repeat(2, 1fr)",
                gap:
                  "18px",
                marginBottom:
                  "25px",
              }}
            >

              <InputField
                label="Driver Name"
                name="driverName"
                value={
                  booking.driverName
                }
                onChange={
                  handleChange
                }
              />

              <InputField
                label="Driver Mobile"
                name="driverCell"
                value={
                  booking.driverCell
                }
                onChange={
                  handleChange
                }
              />

              <InputField
                label="Owner Name"
                name="ownerName"
                value={
                  booking.ownerName
                }
                onChange={
                  handleChange
                }
              />

              <InputField
                label="Owner Mobile"
                name="ownerCell"
                value={
                  booking.ownerCell
                }
                onChange={
                  handleChange
                }
              />

              <InputField
                label="Recommend Mobile"
                name="recommendCell"
                value={
                  booking.recommendCell
                }
                onChange={
                  handleChange
                }
              />

            </div>

            {/* =================================
                3. PAYMENT DETAILS
            ================================= */}

            <SectionTitle
              title="3. PAYMENT DETAILS"
            />

            <div
              style={{
                display:
                  "grid",
                gridTemplateColumns:
                  "repeat(2, 1fr)",
                gap:
                  "18px",
                marginBottom:
                  "25px",
              }}
            >

              <InputField
                label="Lorry Rent"
                name="lorryRent"
                type="number"
                value={
                  booking.lorryRent
                }
                onChange={
                  handleChange
                }
              />

              <InputField
                label="Loading Charges"
                name="loadingCharges"
                type="number"
                value={
                  booking.loadingCharges
                }
                onChange={
                  handleChange
                }
              />

              <InputField
                label="Unloading Charges"
                name="unloadingCharges"
                type="number"
                value={
                  booking.unloadingCharges
                }
                onChange={
                  handleChange
                }
              />

              <InputField
                label="Advance"
                name="advance"
                type="number"
                value={
                  booking.advance
                }
                onChange={
                  handleChange
                }
              />

              <InputField
                label="Commission"
                name="commission"
                type="number"
                value={
                  booking.commission
                }
                onChange={
                  handleChange
                }
              />

              <InputField
                label="Balance"
                name="balance"
                type="number"
                value={
                  booking.balance
                }
                onChange={
                  handleChange
                }
              />

            </div>

            {/* =================================
                4. DELIVERY DETAILS
            ================================= */}

            <SectionTitle
              title="4. DELIVERY DETAILS"
            />

            <div
              style={{
                display:
                  "grid",
                gridTemplateColumns:
                  "repeat(2, 1fr)",
                gap:
                  "18px",
                marginBottom:
                  "25px",
              }}
            >

              <InputField
                label="Delivery Date"
                name="deliveryDate"
                type="date"
                value={
                  booking.deliveryDate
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
                  booking.deliveryTime
                }
                onChange={
                  handleChange
                }
              />

            </div>

            {/* =================================
                5. BOOKING IMAGE
            ================================= */}

            <SectionTitle
              title="5. BOOKING IMAGE"
            />

            <div
              style={{
                border:
                  "1px solid #d8e0e8",
                borderRadius:
                  "8px",
                padding:
                  "20px",
                marginBottom:
                  "25px",
                background:
                  "#fafcff",
              }}
            >

              <div
                style={{
                  display:
                    "flex",
                  gap:
                    "25px",
                  alignItems:
                    "center",
                  flexWrap:
                    "wrap",
                }}
              >

                {/* IMAGE PREVIEW */}

                <div
                  style={{
                    width:
                      "280px",
                    height:
                      "200px",
                    border:
                      "1px solid #cbd5e1",
                    borderRadius:
                      "8px",
                    overflow:
                      "hidden",
                    background:
                      "#fff",
                    display:
                      "flex",
                    alignItems:
                      "center",
                    justifyContent:
                      "center",
                  }}
                >

                  {imagePreview ? (

                    <img
                      src={
                        imagePreview
                      }
                      alt="Booking Preview"
                      style={{
                        width:
                          "100%",
                        height:
                          "100%",
                        objectFit:
                          "contain",
                      }}
                    />

                  ) : (

                    <div
                      style={{
                        color:
                          "#777",
                        textAlign:
                          "center",
                      }}
                    >
                      No Image Available
                    </div>

                  )}

                </div>

                {/* IMAGE UPLOAD */}

                <div
                  style={{
                    flex:
                      1,
                    minWidth:
                      "280px",
                  }}
                >

                  <label
                    htmlFor="bookingImage"
                    style={{
                      display:
                        "block",
                      marginBottom:
                        "8px",
                      fontWeight:
                        "700",
                      color:
                        "#333",
                    }}
                  >
                    Change Booking Image
                  </label>

                  <input
                    id="bookingImage"
                    type="file"
                    accept="image/*"
                    onChange={
                      handleImageChange
                    }
                    style={{
                      width:
                        "100%",
                      padding:
                        "10px",
                      border:
                        "1px solid #cbd5e1",
                      borderRadius:
                        "6px",
                      background:
                        "#fff",
                    }}
                  />

                  <div
                    style={{
                      marginTop:
                        "8px",
                      fontSize:
                        "12px",
                      color:
                        "#666",
                    }}
                  >
                    JPG, JPEG, PNG, WEBP — Maximum 5 MB
                  </div>

                  {selectedImage && (
                    <button
                      type="button"
                      onClick={
                        removeSelectedImage
                      }
                      style={{
                        marginTop:
                          "12px",
                        border:
                          "none",
                        background:
                          "#dc2626",
                        color:
                          "#fff",
                        padding:
                          "8px 14px",
                        borderRadius:
                          "5px",
                        cursor:
                          "pointer",
                        fontWeight:
                          "600",
                      }}
                    >
                      Remove New Image
                    </button>
                  )}

                </div>

              </div>

            </div>

            {/* =================================
                6. DOCUMENTS
            ================================= */}

            <SectionTitle
              title="6. UPLOADED DOCUMENTS"
            />

            <div
              style={{
                display:
                  "grid",
                gridTemplateColumns:
                  "repeat(2, 1fr)",
                gap:
                  "18px",
                marginBottom:
                  "30px",
              }}
            >

              {documents.length ===
              0 ? (

                <div
                  style={{
                    gridColumn:
                      "1 / -1",
                    padding:
                      "20px",
                    border:
                      "1px dashed #cbd5e1",
                    borderRadius:
                      "7px",
                    textAlign:
                      "center",
                    color:
                      "#777",
                  }}
                >
                  No documents uploaded.
                </div>

              ) : (

                documents.map(
                  (
                    doc,
                    index
                  ) => {

                    const fileUrl =
                      getFileUrl(
                        doc.file
                      );

                    const isImage =
                      /\.(jpg|jpeg|png|gif|webp|bmp)(\?.*)?$/i.test(
                        getFileName(
                          doc.file
                        )
                      );

                    return (
                      <div
                        key={
                          `${doc.field}-${index}`
                        }
                        style={{
                          border:
                            "1px solid #d8e0e8",
                          borderRadius:
                            "8px",
                          padding:
                            "15px",
                          background:
                            "#fafcff",
                        }}
                      >

                        <div
                          style={{
                            fontWeight:
                              "800",
                            color:
                              "#07549a",
                            marginBottom:
                              "10px",
                          }}
                        >
                          {
                            doc.title
                          }
                        </div>

                        {/* DOCUMENT PREVIEW */}

                        <div
                          style={{
                            height:
                              "150px",
                            border:
                              "1px solid #e2e8f0",
                            borderRadius:
                              "6px",
                            background:
                              "#fff",
                            display:
                              "flex",
                            alignItems:
                              "center",
                            justifyContent:
                              "center",
                            overflow:
                              "hidden",
                            marginBottom:
                              "10px",
                          }}
                        >

                          {isImage ? (

                            <img
                              src={
                                fileUrl
                              }
                              alt={
                                doc.title
                              }
                              style={{
                                width:
                                  "100%",
                                height:
                                  "100%",
                                objectFit:
                                  "contain",
                              }}
                            />

                          ) : (

                            <div
                              style={{
                                textAlign:
                                  "center",
                                color:
                                  "#555",
                              }}
                            >
                              <div
                                style={{
                                  fontSize:
                                    "45px",
                                }}
                              >
                                📄
                              </div>

                              <div>
                                PDF / Document
                              </div>
                            </div>

                          )}

                        </div>

                        <div
                          style={{
                            fontSize:
                              "12px",
                            color:
                              "#666",
                            wordBreak:
                              "break-word",
                            marginBottom:
                              "10px",
                          }}
                        >
                          Current File:{" "}
                          {getFileName(
                            doc.file
                          )}
                        </div>

                        {/* REPLACE DOCUMENT */}

                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png,.webp"
                          onChange={(
                            e
                          ) =>
                            handleDocumentChange(
                              e,
                              doc.field,
                              doc.index
                            )
                          }
                          style={{
                            width:
                              "100%",
                            padding:
                              "8px",
                            border:
                              "1px solid #cbd5e1",
                            borderRadius:
                              "5px",
                            background:
                              "#fff",
                          }}
                        />

                        {newDocuments.some(
                          (
                            item
                          ) =>
                            item.field ===
                              doc.field &&
                            item.index ===
                              doc.index
                        ) && (

                          <div
                            style={{
                              marginTop:
                                "8px",
                              fontSize:
                                "12px",
                              color:
                                "#16803c",
                              fontWeight:
                                "700",
                            }}
                          >
                            ✓ New file selected
                          </div>

                        )}

                      </div>
                    );
                  }
                )

              )}

            </div>

            {/* =================================
                ADD NEW DOCUMENT
            ================================= */}

            <div
              style={{
                border:
                  "1px dashed #94a3b8",
                padding:
                  "18px",
                borderRadius:
                  "8px",
                marginBottom:
                  "30px",
                background:
                  "#f8fafc",
              }}
            >

              <label
                style={{
                  display:
                    "block",
                  fontWeight:
                    "700",
                  marginBottom:
                    "8px",
                }}
              >
                Add New Document
              </label>

              <input
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                onChange={(
                  e
                ) =>
                  handleDocumentChange(
                    e,
                    "documents",
                    Date.now()
                  )
                }
                style={{
                  width:
                    "100%",
                  padding:
                    "9px",
                  border:
                    "1px solid #cbd5e1",
                  borderRadius:
                    "5px",
                  background:
                    "#fff",
                }}
              />

              {newDocuments
                .filter(
                  (doc) =>
                    doc.field ===
                    "documents"
                )
                .map(
                  (
                    doc,
                    index
                  ) => (
                    <div
                      key={
                        index
                      }
                      style={{
                        marginTop:
                          "8px",
                        display:
                          "flex",
                        justifyContent:
                          "space-between",
                        alignItems:
                          "center",
                        background:
                          "#fff",
                        padding:
                          "8px 10px",
                        borderRadius:
                          "5px",
                        border:
                          "1px solid #e2e8f0",
                      }}
                    >

                      <span
                        style={{
                          fontSize:
                            "12px",
                          color:
                            "#16803c",
                          fontWeight:
                            "600",
                        }}
                      >
                        ✓{" "}
                        {
                          doc.file
                            .name
                        }
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          removeNewDocument(
                            "documents",
                            doc.index
                          )
                        }
                        style={{
                          border:
                            "none",
                          background:
                            "#dc2626",
                          color:
                            "#fff",
                          padding:
                            "5px 9px",
                          borderRadius:
                            "4px",
                          cursor:
                            "pointer",
                          fontSize:
                            "11px",
                        }}
                      >
                        Remove
                      </button>

                    </div>
                  )
                )}

            </div>

            {/* =================================
                BUTTONS
            ================================= */}

            <div
              style={{
                display:
                  "flex",
                justifyContent:
                  "flex-end",
                gap:
                  "12px",
                borderTop:
                  "1px solid #e2e8f0",
                paddingTop:
                  "20px",
              }}
            >

              <button
                type="button"
                onClick={() =>
                  navigate(
                    "/bookings"
                  )
                }
                disabled={
                  saving
                }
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
                    "6px",
                  cursor:
                    "pointer",
                  fontWeight:
                    "700",
                }}
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={
                  saving
                }
                style={{
                  border:
                    "none",
                  background:
                    saving
                      ? "#94a3b8"
                      : "#16803c",
                  color:
                    "#fff",
                  padding:
                    "11px 25px",
                  borderRadius:
                    "6px",
                  cursor:
                    saving
                      ? "not-allowed"
                      : "pointer",
                  fontWeight:
                    "800",
                }}
              >
                {saving
                  ? "Updating..."
                  : "✓ Update Booking"}
              </button>

            </div>

          </form>

        </div>

      </div>

    </DashboardLayout>
  );
};

// =====================================================
// SECTION TITLE
// =====================================================

const SectionTitle = ({
  title,
}) => {
  return (
    <div
      style={{
        background:
          "linear-gradient(90deg, #07549a, #176fc1)",
        color:
          "#fff",
        padding:
          "10px 14px",
        fontSize:
          "16px",
        fontWeight:
          "800",
        borderRadius:
          "6px",
        marginBottom:
          "15px",
        letterSpacing:
          "0.3px",
      }}
    >
      {title}
    </div>
  );
};

// =====================================================
// INPUT FIELD
// =====================================================

const InputField = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  fullWidth = false,
}) => {
  return (
    <div
      style={{
        gridColumn:
          fullWidth
            ? "1 / -1"
            : "auto",
      }}
    >

      <label
        style={{
          display:
            "block",
          marginBottom:
            "6px",
          fontWeight:
            "700",
          fontSize:
            "14px",
          color:
            "#334155",
        }}
      >
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={
          value ?? ""
        }
        onChange={
          onChange
        }
        style={{
          width:
            "100%",
          boxSizing:
            "border-box",
          padding:
            "10px 12px",
          border:
            "1px solid #cbd5e1",
          borderRadius:
            "6px",
          outline:
            "none",
          fontSize:
            "14px",
          background:
            "#fff",
        }}
      />

    </div>
  );
};

export default EditBooking;

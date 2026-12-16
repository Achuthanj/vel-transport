import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import "../BookingList.css";

const SERVER_URL = "http://localhost:5000";

// =====================================================
// BOOKING DETAILS
// =====================================================

const BookingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const pdfRef = useRef(null);

  const [booking, setBooking] = useState(null);

  // ===================================================
  // FETCH BOOKING
  // ===================================================

  useEffect(() => {
    fetchBooking();
  }, [id]);

  const fetchBooking = async () => {
    try {
      const res = await api.get(`/bookings/${id}`);

      setBooking(res.data.booking);
    } catch (error) {
      console.log("Fetch Booking Error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to load booking details"
      );
    }
  };

  // ===================================================
  // FILE URL
  // ===================================================

  const getFileUrl = (file) => {
    if (!file) return "";

    if (file.startsWith("http")) {
      return file;
    }

    if (file.startsWith("/")) {
      return `${SERVER_URL}${file}`;
    }

    return `${SERVER_URL}/uploads/${file}`;
  };

  // ===================================================
  // DATE FORMAT
  // ===================================================

  const formatDate = (date) => {
    if (!date) return "-";

    try {
      return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    } catch {
      return "-";
    }
  };

  // ===================================================
  // MONEY FORMAT
  // ===================================================

  const formatMoney = (value) => {
    const amount = Number(value) || 0;

    return amount.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // ===================================================
  // MULTIPLE ITEMS
  // ===================================================

  const getItems = () => {
    if (!booking?.items) {
      return [];
    }

    // New format
    if (Array.isArray(booking.items)) {
      return booking.items;
    }

    // Old format
    if (typeof booking.items === "string") {
      return [
        {
          itemName: booking.items,
          quantity: "",
          unit: "",
        },
      ];
    }

    return [];
  };

  const items = getItems();

  // ===================================================
  // DOCUMENT LIST
  // ===================================================

  const getDocuments = () => {
    const docs = [];

    // DOCUMENT ARRAY

    if (Array.isArray(booking?.documents)) {
      booking.documents.forEach((file, index) => {
        if (typeof file === "string") {
          docs.push({
            title: `Uploaded Document ${index + 1}`,
            file,
          });
        } else if (file) {
          docs.push({
            title:
              file.name ||
              file.title ||
              `Uploaded Document ${index + 1}`,

            file:
              file.file ||
              file.path ||
              file.url ||
              "",
          });
        }
      });
    }

    // OTHER DOCUMENT FIELDS

    if (booking?.license) {
      docs.push({
        title: "Vehicle License",
        file: booking.license,
      });
    }

    if (booking?.rcBook) {
      docs.push({
        title: "RC Book",
        file: booking.rcBook,
      });
    }

    if (booking?.insurance) {
      docs.push({
        title: "Insurance",
        file: booking.insurance,
      });
    }

    if (booking?.pollution) {
      docs.push({
        title: "Pollution Certificate",
        file: booking.pollution,
      });
    }

    if (booking?.permit) {
      docs.push({
        title: "Permit",
        file: booking.permit,
      });
    }

    return docs.filter((doc) => doc.file);
  };

  // ===================================================
  // FILE TYPE
  // ===================================================

  const isImageFile = (file) => {
    if (!file) return false;

    return /\.(jpg|jpeg|png|gif|webp|bmp)$/i.test(file);
  };

  const isPdfFile = (file) => {
    if (!file) return false;

    return /\.pdf$/i.test(file);
  };

  // ===================================================
  // FILE NAME
  // ===================================================

  const getFileName = (file) => {
    if (!file) return "Uploaded File";

    return (
      file?.split("/").pop()?.split("?")[0] ||
      "Uploaded File"
    );
  };

  // ===================================================
  // DOWNLOAD FILE
  // ===================================================

  const downloadFile = async (file, title) => {
    try {
      const fileUrl = getFileUrl(file);

      const response = await fetch(fileUrl);

      if (!response.ok) {
        throw new Error("Unable to download file");
      }

      const blob = await response.blob();

      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");

      link.href = blobUrl;

      link.download =
        getFileName(file) || `${title}.file`;

      document.body.appendChild(link);

      link.click();

      link.remove();

      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download File Error:", error);

      window.open(
        getFileUrl(file),
        "_blank"
      );
    }
  };

  // ===================================================
  // DOWNLOAD PROFESSIONAL PDF
  // ===================================================

  const downloadPDF = async () => {
    if (!pdfRef.current || !booking) {
      return;
    }

    try {
      const element = pdfRef.current;

      const originalWidth = element.style.width;
      const originalMaxWidth = element.style.maxWidth;
      const originalMinWidth = element.style.minWidth;
      const originalMargin = element.style.margin;

      // A4 WIDTH

      element.style.width = "794px";
      element.style.minWidth = "794px";
      element.style.maxWidth = "794px";
      element.style.margin = "0 auto";

      await new Promise((resolve) => {
        setTimeout(resolve, 300);
      });

      // CAPTURE

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: "#ffffff",
        scrollX: 0,
        scrollY: 0,
        width: 794,
        windowWidth: 794,
        logging: false,
      });

      // RESTORE STYLES

      element.style.width = originalWidth;
      element.style.maxWidth = originalMaxWidth;
      element.style.minWidth = originalMinWidth;
      element.style.margin = originalMargin;

      // CREATE PDF

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      const pdfWidth =
        pdf.internal.pageSize.getWidth();

      const pdfHeight =
        pdf.internal.pageSize.getHeight();

      const margin = 5;

      const contentWidth =
        pdfWidth - margin * 2;

      const usablePageHeight =
        pdfHeight - margin * 2;

      const pageCanvasHeight =
        (usablePageHeight * canvas.width) /
        contentWidth;

      let currentPosition = 0;

      let pageNumber = 0;

      // MULTI PAGE PDF

      while (currentPosition < canvas.height) {
        const remainingHeight =
          canvas.height - currentPosition;

        const currentCanvasHeight = Math.min(
          pageCanvasHeight,
          remainingHeight
        );

        const pageCanvas =
          document.createElement("canvas");

        pageCanvas.width = canvas.width;

        pageCanvas.height =
          Math.ceil(currentCanvasHeight);

        const ctx =
          pageCanvas.getContext("2d");

        ctx.fillStyle = "#ffffff";

        ctx.fillRect(
          0,
          0,
          pageCanvas.width,
          pageCanvas.height
        );

        ctx.drawImage(
          canvas,
          0,
          currentPosition,
          canvas.width,
          currentCanvasHeight,
          0,
          0,
          canvas.width,
          currentCanvasHeight
        );

        const pageImage =
          pageCanvas.toDataURL(
            "image/jpeg",
            0.95
          );

        const pageImageHeight =
          (currentCanvasHeight * contentWidth) /
          canvas.width;

        if (pageNumber > 0) {
          pdf.addPage();
        }

        pdf.addImage(
          pageImage,
          "JPEG",
          margin,
          margin,
          contentWidth,
          pageImageHeight,
          undefined,
          "FAST"
        );

        currentPosition += currentCanvasHeight;

        pageNumber++;
      }

      // SAVE

      const fileName = booking.bookingNo
        ? `${booking.bookingNo}-Booking.pdf`
        : "VEL-TRANSPORT-Booking.pdf";

      pdf.save(fileName);
    } catch (error) {
      console.error(
        "Professional PDF Error:",
        error
      );

      if (pdfRef.current) {
        pdfRef.current.style.width = "";
        pdfRef.current.style.minWidth = "";
        pdfRef.current.style.maxWidth = "";
        pdfRef.current.style.margin = "";
      }

      alert(
        "Unable to generate professional PDF"
      );
    }
  };

  // ===================================================
  // LOADING
  // ===================================================

  if (!booking) {
    return (
      <DashboardLayout>
        <div
          style={{
            textAlign: "center",
            padding: "70px",
            fontSize: "20px",
            fontWeight: "600",
          }}
        >
          Loading Booking Details...
        </div>
      </DashboardLayout>
    );
  }

  // ===================================================
  // DATA
  // ===================================================

  const documents = getDocuments();

  const bookingImage = booking.image
    ? getFileUrl(booking.image)
    : "";

  // ===================================================
  // PAGE
  // ===================================================

  return (
    <DashboardLayout>
      <div
        style={{
          background: "#eef3f8",
          minHeight: "100vh",
          padding: "25px 15px 50px",
        }}
      >
        {/* =================================================
            TOP BUTTONS
        ================================================= */}

        <div
          style={{
            width: "100%",
            maxWidth: "1100px",
            margin: "0 auto 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "10px",
          }}
        >
          {/* BACK */}

          <button
            onClick={() =>
              navigate("/bookings")
            }
            style={{
              border: "none",
              background: "#64748b",
              color: "#fff",
              padding: "10px 18px",
              borderRadius: "7px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            ← Back
          </button>

          {/* PDF */}

          <button
            onClick={downloadPDF}
            style={{
              border: "none",
              background: "#07549a",
              color: "#fff",
              padding: "11px 22px",
              borderRadius: "7px",
              fontSize: "15px",
              fontWeight: "700",
              cursor: "pointer",
              boxShadow:
                "0 4px 10px rgba(0,0,0,0.15)",
            }}
          >
            ⬇ Download Professional PDF
          </button>
        </div>

        {/* =================================================
            PDF CONTENT
        ================================================= */}

        <div
          ref={pdfRef}
          style={{
            width: "100%",
            maxWidth: "1050px",
            margin: "0 auto",
            background: "#ffffff",
            padding: "28px",
            boxSizing: "border-box",
            fontFamily:
              "Arial, Helvetica, sans-serif",
            color: "#222",
            overflow: "hidden",
          }}
        >
          {/* =================================================
              HEADER
          ================================================= */}

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingBottom: "15px",
              borderBottom:
                "4px solid #07549a",
              gap: "20px",
            }}
          >
            {/* COMPANY */}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                flex: 1,
              }}
            >
              <img
                src="/logo.png"
                alt="VEL Transport"
                crossOrigin="anonymous"
                style={{
                  width: "90px",
                  height: "90px",
                  objectFit: "contain",
                  flexShrink: 0,
                }}
              />

              <div>
                <h1
                  style={{
                    margin: 0,
                    color: "#07549a",
                    fontSize: "30px",
                    fontWeight: "800",
                    letterSpacing: "0.5px",
                  }}
                >
                  VEL TRANSPORT
                </h1>

                <div
                  style={{
                    marginTop: "4px",
                    fontSize: "15px",
                    color: "#555",
                    fontWeight: "600",
                  }}
                >
                  Lorry Booking & Transport Service
                </div>

                <div
                  style={{
                    marginTop: "5px",
                    fontSize: "12px",
                    color: "#777",
                  }}
                >
                  Tamil Nadu, India
                </div>
              </div>
            </div>

            {/* BOOKING SUMMARY */}

            <div
              style={{
                width: "215px",
                borderLeft:
                  "1px solid #ddd",
                paddingLeft: "15px",
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  background: "#07549a",
                  color: "#fff",
                  padding: "8px",
                  fontWeight: "700",
                  textAlign: "center",
                  marginBottom: "10px",
                  borderRadius: "4px",
                  fontSize: "13px",
                }}
              >
                BOOKING DETAILS
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  marginBottom: "7px",
                  fontSize: "12px",
                  gap: "8px",
                }}
              >
                <strong>Booking No</strong>

                <strong
                  style={{
                    color: "#d32f2f",
                  }}
                >
                  {booking.bookingNo || "-"}
                </strong>
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent:
                    "space-between",
                  fontSize: "12px",
                  gap: "8px",
                }}
              >
                <strong>Date</strong>

                <span>
                  {formatDate(
                    booking.createdAt
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* =================================================
              1. BOOKING INFORMATION
          ================================================= */}

          <div
            style={{
              marginTop: "20px",
            }}
          >
            <SectionTitle
              title="1. BOOKING INFORMATION"
            />

            <div
              style={{
                display: "flex",
                gap: "15px",
                border:
                  "1px solid #d8e0e8",
                borderTop: "none",
              }}
            >
              {/* DETAILS */}

              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                }}
              >
                <InfoRow
                  label="Booking No"
                  value={booking.bookingNo}
                />

                <InfoRow
                  label="Party Name"
                  value={booking.partyName}
                />

                <InfoRow
                  label="From"
                  value={booking.from}
                />

                <InfoRow
                  label="To"
                  value={booking.to}
                />

                <InfoRow
                  label="Vehicle Number"
                  value={booking.vehicleNumber}
                />

                {/* =================================================
                    ITEMS
                    Item name only.
                    Multiple items vertically centered.
                ================================================= */}

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "42% 58%",
                    borderBottom:
                      "1px solid #e4e9ee",
                    minHeight: "36px",
                  }}
                >
                  {/* ITEMS LABEL */}

                  <div
                    style={{
                      padding: "8px 10px",
                      fontWeight: "700",
                      fontSize: "12px",
                      background: "#fbfcfd",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      wordBreak: "break-word",
                    }}
                  >
                    Items
                  </div>

                  {/* ITEMS LIST */}

                  <div
                    style={{
                      padding: "8px 10px",
                      fontSize: "12px",
                      fontWeight: "600",
                      color: "#222",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      gap: "6px",
                      wordBreak: "break-word",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {items.length > 0 ? (
                      items.map(
                        (item, index) => {
                          const itemName =
                            typeof item ===
                            "string"
                              ? item
                              : item.itemName ||
                                item.name ||
                                item.item ||
                                "-";

                          return (
                            <div
                              key={index}
                              style={{
                                lineHeight:
                                  "20px",
                              }}
                            >
                              {itemName}
                            </div>
                          );
                        }
                      )
                    ) : (
                      <div>-</div>
                    )}
                  </div>
                </div>
              </div>

              {/* BOOKING IMAGE */}

              {bookingImage && (
                <div
                  style={{
                    width: "250px",
                    padding: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent:
                      "center",
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={bookingImage}
                    alt="Booking"
                    crossOrigin="anonymous"
                    style={{
                      width: "225px",
                      height: "165px",
                      objectFit: "contain",
                      border:
                        "1px solid #aaa",
                      borderRadius: "7px",
                      background: "#fff",
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* =================================================
              PAYMENT + CONTACT
          ================================================= */}

          <div
            style={{
              display: "flex",
              gap: "18px",
              marginTop: "18px",
              alignItems:
                "flex-start",
            }}
          >
            {/* PAYMENT */}

            <div
              style={{
                flex: 1,
                minWidth: 0,
              }}
            >
              <SectionTitle
                title="2. PAYMENT DETAILS"
              />

              <div
                style={{
                  border:
                    "1px solid #d8e0e8",
                  borderTop: "none",
                }}
              >
                {/* 1. LOADING CHARGES */}

                <InfoRow
                  label="Loading Charges"
                  value={`₹ ${formatMoney(
                    booking.loadingCharges
                  )}`}
                />

                {/* 2. UNLOADING CHARGES */}

                <InfoRow
                  label="Unloading Charges"
                  value={`₹ ${formatMoney(
                    booking.unloadingCharges
                  )}`}
                />

                {/* 3. LORRY RENT */}

                <InfoRow
                  label="Lorry Rent"
                  value={`₹ ${formatMoney(
                    booking.lorryRent
                  )}`}
                />

                {/* 4. ADVANCE */}

                <InfoRow
                  label="Advance"
                  value={`₹ ${formatMoney(
                    booking.advance
                  )}`}
                />

                {/* 5. BALANCE */}

                <InfoRow
                  label="Balance"
                  value={`₹ ${formatMoney(
                    booking.balance
                  )}`}
                  valueColor={
                    Number(
                      booking.balance
                    ) < 0
                      ? "#d32f2f"
                      : "#16803c"
                  }
                />

                {/* 6. COMMISSION */}

                <InfoRow
                  label="Commission"
                  value={
                    Number(
                      booking.commission
                    ) > 0
                      ? `₹ ${formatMoney(
                          booking.commission
                        )}`
                      : "₹ 0 — Not Added"
                  }
                  valueColor={
                    Number(
                      booking.commission
                    ) > 0
                      ? "#16803c"
                      : "#d32f2f"
                  }
                />
              </div>
            </div>

            {/* CONTACT */}

            <div
              style={{
                flex: 1,
                minWidth: 0,
              }}
            >
              <SectionTitle
                title="3. CONTACT DETAILS"
              />

              <div
                style={{
                  border:
                    "1px solid #d8e0e8",
                  borderTop: "none",
                }}
              >
                <InfoRow
                  label="Driver Name"
                  value={
                    booking.driverName ||
                    "-"
                  }
                />

                <InfoRow
                  label="Driver Mobile"
                  value={
                    booking.driverCell ||
                    "-"
                  }
                />

                <InfoRow
                  label="Owner Name"
                  value={
                    booking.ownerName ||
                    "-"
                  }
                />

                <InfoRow
                  label="Owner Mobile"
                  value={
                    booking.ownerCell ||
                    "-"
                  }
                />

                <InfoRow
                  label="Recommend Mobile"
                  value={
                    booking.recommendCell ||
                    "-"
                  }
                />
              </div>
            </div>
          </div>

          {/* =================================================
              4. DELIVERY DETAILS
          ================================================= */}

          <div
            style={{
              marginTop: "18px",
            }}
          >
            <SectionTitle
              title="4. DELIVERY DETAILS"
            />

            <div
              style={{
                border:
                  "1px solid #d8e0e8",
                borderTop: "none",
              }}
            >
              <InfoRow
                label="Delivery Date"
                value={formatDate(
                  booking.deliveryDate
                )}
              />

              <InfoRow
                label="Delivery Time"
                value={
                  booking.deliveryTime ||
                  "-"
                }
              />
            </div>
          </div>

          {/* =================================================
              FOOTER
          ================================================= */}

          <div
            style={{
              marginTop: "25px",
              paddingTop: "12px",
              borderTop:
                "3px solid #07549a",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: "17px",
                fontWeight: "800",
                color: "#07549a",
              }}
            >
              VEL TRANSPORT
            </div>

            <div
              style={{
                marginTop: "4px",
                fontSize: "11px",
                color: "#666",
              }}
            >
              Lorry Booking & Transport Service
            </div>

            <div
              style={{
                marginTop: "10px",
                background: "#07549a",
                color: "#fff",
                padding: "9px",
                fontSize: "12px",
                fontWeight: "600",
              }}
            >
              Thank You For Choosing VEL TRANSPORT
            </div>
          </div>
        </div>

        {/* =================================================
            UPLOADED DOCUMENTS
        ================================================= */}

        {documents.length > 0 && (
          <div
            style={{
              width: "100%",
              maxWidth: "1050px",
              margin: "25px auto 0",
              background: "#ffffff",
              padding: "25px",
              borderRadius: "8px",
              boxShadow:
                "0 4px 15px rgba(0,0,0,0.08)",
              boxSizing: "border-box",
            }}
          >
            {/* DOCUMENT HEADER */}

            <div
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems: "center",
                marginBottom: "20px",
                paddingBottom: "12px",
                borderBottom:
                  "3px solid #07549a",
              }}
            >
              <div>
                <h3
                  style={{
                    margin: 0,
                    color: "#07549a",
                    fontWeight: "800",
                  }}
                >
                  📁 Uploaded Documents
                </h3>

                <div
                  style={{
                    marginTop: "5px",
                    color: "#64748b",
                    fontSize: "13px",
                  }}
                >
                  View or download booking documents
                </div>
              </div>

              <span
                style={{
                  background: "#e0f2fe",
                  color: "#07549a",
                  padding: "7px 13px",
                  borderRadius: "20px",
                  fontSize: "13px",
                  fontWeight: "700",
                }}
              >
                {documents.length} File
                {documents.length > 1
                  ? "s"
                  : ""}
              </span>
            </div>

            {/* DOCUMENT CARDS */}

            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "18px",
              }}
            >
              {documents.map(
                (doc, index) => {
                  const fileUrl =
                    getFileUrl(doc.file);

                  const image =
                    isImageFile(doc.file);

                  const pdf =
                    isPdfFile(doc.file);

                  return (
                    <div
                      key={index}
                      style={{
                        border:
                          "1px solid #dbe3eb",
                        borderRadius: "10px",
                        overflow: "hidden",
                        background:
                          "#f8fafc",
                        boxShadow:
                          "0 2px 8px rgba(0,0,0,0.06)",
                      }}
                    >
                      {/* FILE TITLE */}

                      <div
                        style={{
                          background:
                            "#07549a",
                          color: "#fff",
                          padding:
                            "12px 15px",
                          fontWeight: "700",
                          fontSize: "14px",
                        }}
                      >
                        📄 {doc.title}
                      </div>

                      {/* PREVIEW */}

                      <div
                        style={{
                          height: "180px",
                          background:
                            "#ffffff",
                          display: "flex",
                          alignItems:
                            "center",
                          justifyContent:
                            "center",
                          borderBottom:
                            "1px solid #e2e8f0",
                          overflow: "hidden",
                        }}
                      >
                        {image ? (
                          <img
                            src={fileUrl}
                            alt={doc.title}
                            crossOrigin="anonymous"
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit:
                                "contain",
                            }}
                          />
                        ) : pdf ? (
                          <div
                            style={{
                              textAlign:
                                "center",
                            }}
                          >
                            <div
                              style={{
                                fontSize:
                                  "55px",
                                marginBottom:
                                  "8px",
                              }}
                            >
                              📕
                            </div>

                            <strong
                              style={{
                                color:
                                  "#475569",
                              }}
                            >
                              PDF Document
                            </strong>
                          </div>
                        ) : (
                          <div
                            style={{
                              textAlign:
                                "center",
                            }}
                          >
                            <div
                              style={{
                                fontSize:
                                  "55px",
                                marginBottom:
                                  "8px",
                              }}
                            >
                              📄
                            </div>

                            <strong
                              style={{
                                color:
                                  "#475569",
                              }}
                            >
                              Document Uploaded
                            </strong>
                          </div>
                        )}
                      </div>

                      {/* FILE NAME */}

                      <div
                        style={{
                          padding:
                            "10px 12px 5px",
                          fontSize: "12px",
                          color: "#64748b",
                          textAlign: "center",
                          wordBreak:
                            "break-word",
                          minHeight: "38px",
                        }}
                      >
                        {getFileName(
                          doc.file
                        )}
                      </div>

                      {/* VIEW + DOWNLOAD */}

                      <div
                        style={{
                          display: "flex",
                          gap: "10px",
                          padding:
                            "10px 12px 14px",
                        }}
                      >
                        {/* VIEW */}

                        <button
                          type="button"
                          onClick={() =>
                            window.open(
                              fileUrl,
                              "_blank",
                              "noopener,noreferrer"
                            )
                          }
                          style={{
                            flex: 1,
                            border: "none",
                            background:
                              "#07549a",
                            color: "#fff",
                            padding:
                              "10px 12px",
                            borderRadius:
                              "6px",
                            fontSize: "13px",
                            fontWeight: "700",
                            cursor:
                              "pointer",
                          }}
                        >
                          👁 View
                        </button>

                        {/* DOWNLOAD */}

                        <button
                          type="button"
                          onClick={() =>
                            downloadFile(
                              doc.file,
                              doc.title
                            )
                          }
                          style={{
                            flex: 1,
                            border:
                              "1px solid #16a34a",
                            background:
                              "#16a34a",
                            color: "#fff",
                            padding:
                              "10px 12px",
                            borderRadius:
                              "6px",
                            fontSize: "13px",
                            fontWeight: "700",
                            cursor:
                              "pointer",
                          }}
                        >
                          ⬇ Download
                        </button>
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </div>
        )}

        {/* =================================================
            NO DOCUMENTS
        ================================================= */}

        {documents.length === 0 && (
          <div
            style={{
              width: "100%",
              maxWidth: "1050px",
              margin: "25px auto 0",
              background: "#ffffff",
              padding: "30px",
              borderRadius: "8px",
              textAlign: "center",
              border:
                "1px dashed #cbd5e1",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                fontSize: "45px",
                marginBottom: "10px",
              }}
            >
              📁
            </div>

            <h4
              style={{
                color: "#475569",
                marginBottom: "5px",
              }}
            >
              No Documents Uploaded
            </h4>

            <p
              style={{
                color: "#64748b",
                margin: 0,
              }}
            >
              No documents are available
              for this booking.
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

// =====================================================
// SECTION TITLE
// =====================================================

const SectionTitle = ({ title }) => {
  return (
    <div
      style={{
        background:
          "linear-gradient(90deg, #07549a, #176fc1)",
        color: "#fff",
        padding: "9px 13px",
        fontSize: "14px",
        fontWeight: "800",
        borderRadius: "5px 5px 0 0",
        letterSpacing: "0.3px",
      }}
    >
      {title}
    </div>
  );
};

// =====================================================
// INFO ROW
// =====================================================

const InfoRow = ({
  label,
  value,
  valueColor = "#222",
}) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "42% 58%",
        borderBottom:
          "1px solid #e4e9ee",
        minHeight: "36px",
      }}
    >
      <div
        style={{
          padding: "8px 10px",
          fontWeight: "700",
          fontSize: "12px",
          background: "#fbfcfd",
          wordBreak: "break-word",
        }}
      >
        {label}
      </div>

      <div
        style={{
          padding: "8px 10px",
          fontSize: "12px",
          color: valueColor,
          fontWeight: "600",
          wordBreak: "break-word",
          overflowWrap: "anywhere",
        }}
      >
        {value || "-"}
      </div>
    </div>
  );
};

export default BookingDetails;
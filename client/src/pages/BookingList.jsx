import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";
import "../BookingList.css";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const BookingList = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);

  const [search, setSearch] = useState("");
  const [searchDate, setSearchDate] = useState("");

  /* ==========================================
     FETCH BOOKINGS
  ========================================== */

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await api.get("/bookings");

      const data = res.data.bookings || [];

      setBookings(data);
      setFilteredBookings(data);
    } catch (err) {
      console.log("Fetch Bookings Error:", err);
    }
  };

  /* ==========================================
     SEARCH + DATE FILTER
  ========================================== */

  useEffect(() => {
    const searchText = search.toLowerCase().trim();

    const result = bookings.filter((booking) => {
      const matchesSearch =
        String(booking.partyName || "")
          .toLowerCase()
          .includes(searchText) ||

        String(booking.vehicleNumber || "")
          .toLowerCase()
          .includes(searchText) ||

        String(booking.from || "")
          .toLowerCase()
          .includes(searchText) ||

        String(booking.to || "")
          .toLowerCase()
          .includes(searchText) ||

        String(booking.bookingNo || "")
          .toLowerCase()
          .includes(searchText);

      let matchesDate = true;

      if (searchDate) {
        if (!booking.deliveryDate) {
          matchesDate = false;
        } else {
          const bookingDate = new Date(
            booking.deliveryDate
          );

          const formattedDate =
            bookingDate.getFullYear() +
            "-" +
            String(
              bookingDate.getMonth() + 1
            ).padStart(2, "0") +
            "-" +
            String(
              bookingDate.getDate()
            ).padStart(2, "0");

          matchesDate =
            formattedDate === searchDate;
        }
      }

      return matchesSearch && matchesDate;
    });

    setFilteredBookings(result);
  }, [search, searchDate, bookings]);

  /* ==========================================
     RESET
  ========================================== */

  const handleReset = () => {
    setSearch("");
    setSearchDate("");
  };

  /* ==========================================
     DELETE BOOKING
  ========================================== */

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this booking?")) {
      return;
    }

    try {
      await api.delete(`/bookings/${id}`);

      fetchBookings();
    } catch (err) {
      console.log("Delete Booking Error:", err);
    }
  };

  /* ==========================================
     FORMAT DATE
  ========================================== */

  const formatDate = (date) => {
    if (!date) {
      return "-";
    }

    return new Date(date).toLocaleDateString("en-IN");
  };

  /* ==========================================
     FORMAT ITEMS
  ========================================== */

  const formatItems = (items) => {
    if (!items) {
      return "-";
    }

    if (Array.isArray(items)) {
      return items.join(", ");
    }

    return String(items);
  };

  /* ==========================================
     CONVERT LOGO PNG TO BASE64
     
     logo.png is inside public folder
     
     public/
       logo.png
  ========================================== */

  const getLogoBase64 = () => {
    return new Promise((resolve, reject) => {
      const img = new Image();

      img.crossOrigin = "Anonymous";

      img.onload = () => {
        try {
          const canvas =
            document.createElement("canvas");

          canvas.width = img.width;
          canvas.height = img.height;

          const ctx =
            canvas.getContext("2d");

          ctx.drawImage(
            img,
            0,
            0
          );

          const dataURL =
            canvas.toDataURL(
              "image/png"
            );

          resolve(dataURL);
        } catch (error) {
          reject(error);
        }
      };

      img.onerror = () => {
        reject(
          new Error(
            "Unable to load logo.png"
          )
        );
      };

      /* IMPORTANT:
         logo.png is inside public folder
      */

      img.src = "/logo.png";
    });
  };

  /* ==========================================
     ADD BACKGROUND LOGO
  ========================================== */

  const addBackgroundLogo = (
    doc,
    logoBase64
  ) => {
    try {
      const pageWidth = 297;
      const pageHeight = 210;

      /*
        Logo size
      */

      const logoWidth = 90;
      const logoHeight = 90;

      /*
        Center position
      */

      const logoX =
        (pageWidth - logoWidth) / 2;

      const logoY =
        (pageHeight - logoHeight) / 2;

      /*
        Light watermark
      */

      if (doc.setGState && doc.GState) {
        doc.setGState(
          new doc.GState({
            opacity: 0.08,
          })
        );
      }

      doc.addImage(
        logoBase64,
        "PNG",
        logoX,
        logoY,
        logoWidth,
        logoHeight
      );

      /*
        Reset opacity
      */

      if (doc.setGState && doc.GState) {
        doc.setGState(
          new doc.GState({
            opacity: 1,
          })
        );
      }
    } catch (error) {
      console.log(
        "Background Logo Error:",
        error
      );
    }
  };

  /* ==========================================
     DOWNLOAD ALL BOOKINGS
  ========================================== */

  const handleDownloadAll = async () => {
    if (bookings.length === 0) {
      alert(
        "No bookings available to download."
      );

      return;
    }

    try {
      /*
        Load logo from public/logo.png
      */

      const logoBase64 =
        await getLogoBase64();

      /*
        Create PDF
      */

      const doc = new jsPDF(
        "landscape",
        "mm",
        "a4"
      );

      /* ======================================
         BACKGROUND LOGO - PAGE 1
      ====================================== */

      addBackgroundLogo(
        doc,
        logoBase64
      );

      /* ======================================
         TITLE
      ====================================== */

      doc.setFontSize(18);

      doc.setFont(
        "helvetica",
        "bold"
      );

      doc.text(
        "VEL TRANSPORT MANAGEMENT SYSTEM",
        148,
        15,
        {
          align: "center",
        }
      );

      doc.setFontSize(13);

      doc.setFont(
        "helvetica",
        "normal"
      );

      doc.text(
        "All Booking Details",
        148,
        23,
        {
          align: "center",
        }
      );

      /* ======================================
         SUMMARY
      ====================================== */

      doc.setFontSize(9);

      doc.text(
        `Total Bookings: ${bookings.length}`,
        12,
        32
      );

      doc.text(
        `Generated: ${new Date().toLocaleString(
          "en-IN"
        )}`,
        12,
        38
      );

      /* ======================================
         TABLE DATA
      ====================================== */

      const tableData = bookings.map(
        (booking, index) => {
          const balance =
            Number(
              booking.balance
            ) || 0;

          const commission =
            Number(
              booking.commission
            ) || 0;

          return [
            /* # */

            index + 1,

            /* Booking Number */

            booking.bookingNo || "-",

            /* Party */

            booking.partyName || "-",

            /* ==================================
               ROUTE

               PDF:
               Madurai to Chennai

               No ↓
               No !
            ================================== */

            `${booking.from || "-"} to ${
              booking.to || "-"
            }`,

            /* Vehicle */

            booking.vehicleNumber || "-",

            /* Driver */

            booking.driverCell || "-",

            /* Owner */

            booking.ownerCell || "-",

            /* Items */

            formatItems(
              booking.items
            ),

            /* ==================================
               BALANCE
               
               Rs. instead of ₹
            ================================== */

            `Rs. ${balance.toLocaleString(
              "en-IN"
            )}`,

            /* ==================================
               COMMISSION

               Rs. instead of ₹
            ================================== */

            `Rs. ${commission.toLocaleString(
              "en-IN"
            )}`,

            /* Delivery Date */

            formatDate(
              booking.deliveryDate
            ),

            /* Time */

            booking.deliveryTime || "-",
          ];
        }
      );

      /* ======================================
         CREATE TABLE
      ====================================== */

      autoTable(doc, {
        startY: 44,

        head: [
          [
            "#",
            "Booking No",
            "Party",
            "Route",
            "Vehicle",
            "Driver",
            "Owner",
            "Items",
            "Balance",
            "Commission",
            "Delivery Date",
            "Time",
          ],
        ],

        body: tableData,

        theme: "grid",

        styles: {
          fontSize: 7,
          cellPadding: 2,
          valign: "middle",
        },

        headStyles: {
          fontSize: 7,
          fontStyle: "bold",
        },

        /* ==================================
           COLUMN SETTINGS
        ================================== */

        columnStyles: {
          /*
            Route
          */

          3: {
            halign: "center",
            valign: "middle",
          },

          /*
            Balance
          */

          8: {
            halign: "center",
          },

          /*
            Commission
          */

          9: {
            halign: "center",
          },
        },

        margin: {
          left: 8,
          right: 8,
        },

        /* ==================================
           ADD LOGO TO EVERY NEW PAGE
        ================================== */

        didDrawPage: (data) => {
          /*
            Page 1 already has logo.

            For page 2, 3, 4...
            add logo.
          */

          if (data.pageNumber > 1) {
            addBackgroundLogo(
              doc,
              logoBase64
            );
          }
        },
      });

      /* ======================================
         FOOTER
      ====================================== */

      const pageCount =
        doc.internal.getNumberOfPages();

      for (
        let i = 1;
        i <= pageCount;
        i++
      ) {
        doc.setPage(i);

        doc.setFontSize(8);

        doc.setFont(
          "helvetica",
          "normal"
        );

        doc.text(
          `VEL Transport - Page ${i} of ${pageCount}`,
          148,
          202,
          {
            align: "center",
          }
        );
      }

      /* ======================================
         DOWNLOAD
      ====================================== */

      const today =
        new Date()
          .toISOString()
          .split("T")[0];

      doc.save(
        `VEL-Transport-All-Bookings-${today}.pdf`
      );

    } catch (error) {
      console.log(
        "Download All Error:",
        error
      );

      alert(
        "Unable to download bookings. Please check logo.png in public folder."
      );
    }
  };

  /* ==========================================
     RENDER
  ========================================== */

  return (
    <DashboardLayout>

      <div className="booking-page">

        {/* =====================================
            HEADER
        ===================================== */}

        <div className="booking-header">

          <h2>
            📋 View Bookings
          </h2>

        </div>

        {/* =====================================
            SEARCH AREA
        ===================================== */}

        <div className="booking-search-area">

          {/* SEARCH */}

          <div className="search-field">

            <label>
              Search
            </label>

            <input
              type="text"
              placeholder="Party / Vehicle / From / To..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />

          </div>

          {/* DELIVERY DATE */}

          <div className="search-field">

            <label>
              Delivery Date
            </label>

            <input
              type="date"
              value={searchDate}
              onChange={(e) =>
                setSearchDate(
                  e.target.value
                )
              }
            />

          </div>

          {/* SEARCH BUTTON */}

          <button
            className="search-btn"
            type="button"
          >
            Search
          </button>

          {/* RESET BUTTON */}

          <button
            className="reset-btn"
            type="button"
            onClick={handleReset}
          >
            Reset
          </button>

          {/* DOWNLOAD ALL */}

          <button
            type="button"
            className="download-all-btn"
            onClick={
              handleDownloadAll
            }
          >
            📥 Download All
          </button>

        </div>

        {/* =====================================
            TABLE
        ===================================== */}

        <div className="booking-table-container">

          <table className="booking-table">

            <thead>

              <tr>

                <th>
                  #
                </th>

                <th>
                  Booking No
                </th>

                <th>
                  Party
                </th>

                <th>
                  Route
                </th>

                <th>
                  Vehicle
                </th>

                <th>
                  Driver
                </th>

                <th>
                  Balance
                </th>

                <th>
                  Commission
                </th>

                <th>
                  Delivery
                </th>

                <th>
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredBookings.length ===
              0 ? (

                <tr>

                  <td
                    colSpan="10"
                    className="no-bookings"
                  >
                    No Bookings Found
                  </td>

                </tr>

              ) : (

                filteredBookings.map(
                  (
                    booking,
                    index
                  ) => {

                    /* =========================
                       BALANCE
                    ========================= */

                    const balance =
                      Number(
                        booking.balance
                      ) || 0;

                    /* =========================
                       COMMISSION
                    ========================= */

                    const rawCommission =
                      booking.commission;

                    const hasCommission =
                      rawCommission !==
                        null &&
                      rawCommission !==
                        undefined &&
                      rawCommission !==
                        "";

                    const commission =
                      hasCommission
                        ? Number(
                            rawCommission
                          )
                        : 0;

                    const isCommissionZeroOrEmpty =
                      !hasCommission ||
                      commission === 0;

                    return (

                      <tr
                        key={
                          booking._id
                        }
                      >

                        {/* NUMBER */}

                        <td>
                          {index + 1}
                        </td>

                        {/* BOOKING NUMBER */}

                        <td>

                          <span className="booking-number">

                            {booking.bookingNo ||
                              "-"}

                          </span>

                        </td>

                        {/* PARTY */}

                        <td>

                          <strong>

                            {booking.partyName ||
                              "-"}

                          </strong>

                        </td>

                        {/* ROUTE */}

                        <td>

                          <div className="route-cell">

                            <span>

                              {booking.from ||
                                "-"}

                            </span>

                            <span className="route-arrow">

                              ↓

                            </span>

                            <span>

                              {booking.to ||
                                "-"}

                            </span>

                          </div>

                        </td>

                        {/* VEHICLE */}

                        <td>

                          {booking.vehicleNumber ||
                            "-"}

                        </td>

                        {/* DRIVER */}

                        <td>

                          {booking.driverCell ||
                            "-"}

                        </td>

                        {/* BALANCE */}

                        <td>

                          <span
                            className={
                              balance <
                              0
                                ? "balance-negative"
                                : "balance-normal"
                            }
                          >

                            ₹{" "}

                            {balance.toLocaleString(
                              "en-IN"
                            )}

                          </span>

                        </td>

                        {/* COMMISSION */}

                        <td>

                          <span
                            className={
                              isCommissionZeroOrEmpty
                                ? "commission-zero"
                                : "commission-normal"
                            }
                          >

                            {isCommissionZeroOrEmpty
                              ? "₹ 0"
                              : `₹ ${commission.toLocaleString(
                                  "en-IN"
                                )}`}

                          </span>

                        </td>

                        {/* DELIVERY */}

                        <td>

                          <div className="delivery-cell">

                            <span>

                              {formatDate(
                                booking.deliveryDate
                              )}

                            </span>

                            {booking.deliveryTime && (

                              <span className="delivery-time">

                                {
                                  booking.deliveryTime
                                }

                              </span>

                            )}

                          </div>

                        </td>

                        {/* ACTION */}

                        <td>

                          <div className="action-buttons">

                            {/* VIEW */}

                            <button
                              type="button"
                              className="action-view"
                              title="View"
                              onClick={() =>
                                navigate(
                                  `/bookings/${booking._id}`
                                )
                              }
                            >
                              👁
                            </button>

                            {/* EDIT */}

                            <button
                              type="button"
                              className="action-edit"
                              title="Edit"
                              onClick={() =>
                                navigate(
                                  `/booking/edit/${booking._id}`
                                )
                              }
                            >
                              ✏
                            </button>

                            {/* DELETE */}

                            <button
                              type="button"
                              className="action-delete"
                              title="Delete"
                              onClick={() =>
                                handleDelete(
                                  booking._id
                                )
                              }
                            >
                              🗑
                            </button>

                          </div>

                        </td>

                      </tr>

                    );
                  }
                )
              )}

            </tbody>

          </table>

        </div>

        {/* =====================================
            FOOTER
        ===================================== */}

        <div className="booking-footer">

          <span>

            Showing{" "}

            <strong>
              {
                filteredBookings.length
              }
            </strong>{" "}

            of{" "}

            <strong>
              {bookings.length}
            </strong>{" "}

            bookings

          </span>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default BookingList;
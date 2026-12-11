import { useState } from "react";

function Landlords() {
  const [phone, setPhone] = useState("");
  const [loadingPlan, setLoadingPlan] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Property Upload Handler -> Django /upload/
  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);
    const formData = new FormData(e.target);

    try {
      const response = await fetch("http://127.0.0.1:8000/upload/", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        alert(result.message || "Property listed successfully!");
        e.target.reset();
      } else {
        alert(result.error || "Failed to upload property.");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert(
        "Could not connect to server. Check your Django terminal or CORS settings.",
      );
    } finally {
      setUploading(false);
    }
  };

  // Formats 07..., 01..., or +254... to 2547... / 2541... for Daraja API
  const formatKenyanPhone = (rawPhone) => {
    const cleaned = rawPhone.trim().replace(/\s+/g, "");
    if (cleaned.startsWith("0")) return "254" + cleaned.slice(1);
    if (cleaned.startsWith("+254")) return cleaned.slice(1);
    return cleaned;
  };

  // M-Pesa STK Push Handler -> Django /api/mpesa/pay/
  const handlePayment = async (planName, planAmount) => {
    if (!phone.trim()) {
      alert("Please enter your M-Pesa phone number first.");
      document.getElementById("mpesa-phone")?.focus();
      return;
    }

    setLoadingPlan(planName);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/mpesa/pay/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: formatKenyanPhone(phone),
          amount: Number(planAmount),
        }),
      });

      const data = await response.json();
      console.log("Django response:", data);

      if (!response.ok) {
        alert(data.error || data.detail || "Payment request failed.");
        return;
      }

      if (data.ResponseCode === "0") {
        alert(
          `STK Push sent to ${phone} for KES ${planAmount}. Check your phone to enter your M-Pesa PIN.`,
        );
      } else {
        alert(
          data.error || data.ResponseDescription || "Payment request failed.",
        );
      }
    } catch (error) {
      console.error("Payment error:", error);
      alert("Could not connect to M-Pesa payment endpoint.");
    } finally {
      setLoadingPlan(null);
    }
  };

  const CheckIcon = () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#059669"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="me-2 flex-shrink-0"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );

  const inputStyle = {
    borderColor: "#CBD5E1",
    borderRadius: "10px",
    padding: "0.65rem 0.9rem",
    boxShadow: "none",
    fontSize: "0.95rem",
  };

  const amenitiesList = [
    "Wi-Fi",
    "CCTV",
    "Borehole Water",
    "Parking",
    "24/7 Security",
    "Balcony",
    "Backup Generator",
    "Prepaid Token Meter",
  ];

  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}>
      {/* Quiet, Modern Hero Section */}
      <section className="container pt-5 pb-4 text-center">
        <div className="mx-auto" style={{ maxWidth: "720px" }}>
          <span
            className="d-inline-block rounded-pill px-3 py-1 mb-3 fw-medium"
            style={{
              backgroundColor: "#F1F5F9",
              color: "#475569",
              fontSize: "0.85rem",
              letterSpacing: "0.02em",
            }}
          >
            For Landlords & Property Managers
          </span>

          <h1
            className="fw-bold mb-3"
            style={{
              fontSize: "clamp(2rem, 4vw, 2.85rem)",
              letterSpacing: "-0.03em",
              lineHeight: "1.18",
              color: "#0F172A",
            }}
          >
            Fill your units faster with verified tenants.
          </h1>

          <p
            className="mx-auto mb-0"
            style={{
              fontSize: "1.08rem",
              lineHeight: "1.65",
              color: "#64748B",
              maxWidth: "580px",
            }}
          >
            List apartments, bedsitters, Airbnbs, or commercial spaces on Pata
            Keja in minutes. Connect directly with serious house hunters across
            Nairobi and Kenya—no middlemen, no delays.
          </p>
        </div>
      </section>

      {/* Subtle 3-Step Process */}
      <section className="container py-5">
        <div
          className="p-4 p-md-5 rounded-4"
          style={{
            backgroundColor: "#F8FAFC",
            border: "1px solid #E2E8F0",
          }}
        >
          <div className="text-center mb-5">
            <h2
              className="fw-semibold mb-2"
              style={{
                fontSize: "1.5rem",
                letterSpacing: "-0.02em",
                color: "#0F172A",
              }}
            >
              How it works
            </h2>
            <p className="mb-0 small" style={{ color: "#64748B" }}>
              From listing to signed lease in three straightforward steps.
            </p>
          </div>

          <div className="row row-cols-1 row-cols-md-3 g-4">
            <div className="col">
              <div
                className="h-100 p-4 rounded-4 bg-white"
                style={{ border: "1px solid #E2E8F0" }}
              >
                <span
                  className="d-inline-block fw-semibold mb-3"
                  style={{
                    fontSize: "0.8rem",
                    color: "#059669",
                    backgroundColor: "#ECFDF5",
                    padding: "4px 10px",
                    borderRadius: "8px",
                  }}
                >
                  01
                </span>
                <h5
                  className="fw-semibold mb-2"
                  style={{ fontSize: "1.05rem", color: "#0F172A" }}
                >
                  Create your listing
                </h5>
                <p
                  className="mb-0 small"
                  style={{ color: "#64748B", lineHeight: "1.6" }}
                >
                  Add property details, monthly rent, deposit terms, and clear
                  photos or a quick phone walkthrough video.
                </p>
              </div>
            </div>

            <div className="col">
              <div
                className="h-100 p-4 rounded-4 bg-white"
                style={{ border: "1px solid #E2E8F0" }}
              >
                <span
                  className="d-inline-block fw-semibold mb-3"
                  style={{
                    fontSize: "0.8rem",
                    color: "#059669",
                    backgroundColor: "#ECFDF5",
                    padding: "4px 10px",
                    borderRadius: "8px",
                  }}
                >
                  02
                </span>
                <h5
                  className="fw-semibold mb-2"
                  style={{ fontSize: "1.05rem", color: "#0F172A" }}
                >
                  Quick verification
                </h5>
                <p
                  className="mb-0 small"
                  style={{ color: "#64748B", lineHeight: "1.6" }}
                >
                  Confirm your phone number and caretaker or ownership details
                  to earn the Verified Badge.
                </p>
              </div>
            </div>

            <div className="col">
              <div
                className="h-100 p-4 rounded-4 bg-white"
                style={{ border: "1px solid #E2E8F0" }}
              >
                <span
                  className="d-inline-block fw-semibold mb-3"
                  style={{
                    fontSize: "0.8rem",
                    color: "#059669",
                    backgroundColor: "#ECFDF5",
                    padding: "4px 10px",
                    borderRadius: "8px",
                  }}
                >
                  03
                </span>
                <h5
                  className="fw-semibold mb-2"
                  style={{ fontSize: "1.05rem", color: "#0F172A" }}
                >
                  Host viewings & close
                </h5>
                <p
                  className="mb-0 small"
                  style={{ color: "#64748B", lineHeight: "1.6" }}
                >
                  Coordinate viewing times directly with interested tenants and
                  sign your lease without agency friction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean, Understated Subscription Plans */}
      <section id="subscriptions" className="container py-5">
        <div className="text-center mb-4">
          <h2
            className="fw-bold mb-2"
            style={{
              fontSize: "1.85rem",
              letterSpacing: "-0.02em",
              color: "#0F172A",
            }}
          >
            Simple, transparent plans
          </h2>
          <p
            className="mx-auto mb-0"
            style={{ color: "#64748B", maxWidth: "540px", fontSize: "0.98rem" }}
          >
            Start listing for free, or upgrade to place your units at the top of
            search results. Instant checkout via M-Pesa.
          </p>
        </div>

        {/* Minimalist M-Pesa Number Bar */}
        <div className="row justify-content-center mb-5">
          <div className="col-12 col-md-6 col-lg-5">
            <div
              className="p-3 rounded-4"
              style={{
                backgroundColor: "#F8FAFC",
                border: "1px solid #E2E8F0",
              }}
            >
              <label
                htmlFor="mpesa-phone"
                className="form-label fw-medium mb-1 d-flex justify-content-between"
                style={{ fontSize: "0.85rem", color: "#334155" }}
              >
                <span>M-Pesa Phone Number</span>
                <span style={{ color: "#059669", fontSize: "0.8rem" }}>
                  Instant STK Push
                </span>
              </label>
              <input
                type="tel"
                id="mpesa-phone"
                className="form-control bg-white"
                placeholder="0712 345 678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={inputStyle}
              />
            </div>
          </div>
        </div>

        {/* Pricing Tiers */}
        <div className="row row-cols-1 row-cols-md-3 g-4 align-items-stretch">
          {/* Tier 1: Starter */}
          <div className="col">
            <div
              className="h-100 p-4 rounded-4 d-flex flex-column bg-white"
              style={{ border: "1px solid #E2E8F0" }}
            >
              <div className="mb-3">
                <h5
                  className="fw-semibold mb-1"
                  style={{ fontSize: "1.1rem", color: "#0F172A" }}
                >
                  Starter
                </h5>
                <p className="mb-0 small" style={{ color: "#64748B" }}>
                  For individual owners & caretakers
                </p>
              </div>

              <div
                className="my-3 pb-3"
                style={{ borderBottom: "1px solid #F1F5F9" }}
              >
                <span
                  className="fw-bold"
                  style={{ fontSize: "2.1rem", letterSpacing: "-0.03em" }}
                >
                  KES 0
                </span>
                <span className="small" style={{ color: "#64748B" }}>
                  {" "}
                  / month
                </span>
              </div>

              <ul
                className="list-unstyled small mb-4 d-flex flex-column gap-2"
                style={{ color: "#475569" }}
              >
                <li className="d-flex align-items-center">
                  <CheckIcon /> Up to 2 active property listings
                </li>
                <li className="d-flex align-items-center">
                  <CheckIcon /> Standard search placement
                </li>
                <li className="d-flex align-items-center">
                  <CheckIcon /> Direct tenant inquiries
                </li>
              </ul>

              <a
                href="#list-property"
                className="btn w-100 mt-auto fw-medium"
                style={{
                  backgroundColor: "#F8FAFC",
                  color: "#0F172A",
                  border: "1px solid #CBD5E1",
                  borderRadius: "10px",
                  padding: "0.65rem",
                }}
              >
                Start for Free
              </a>
            </div>
          </div>

          {/* Tier 2: Pro Landlord */}
          <div className="col">
            <div
              className="h-100 p-4 rounded-4 d-flex flex-column bg-white position-relative"
              style={{
                border: "1.5px solid #059669",
                boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.05)",
              }}
            >
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h5
                    className="fw-semibold mb-1"
                    style={{ fontSize: "1.1rem", color: "#0F172A" }}
                  >
                    Pro Landlord
                  </h5>
                  <p className="mb-0 small" style={{ color: "#64748B" }}>
                    For landlords filling multiple units
                  </p>
                </div>
                <span
                  className="rounded-pill px-2 py-1 fw-medium"
                  style={{
                    backgroundColor: "#ECFDF5",
                    color: "#059669",
                    fontSize: "0.75rem",
                  }}
                >
                  Popular
                </span>
              </div>

              <div
                className="my-3 pb-3"
                style={{ borderBottom: "1px solid #F1F5F9" }}
              >
                <span
                  className="fw-bold"
                  style={{ fontSize: "2.1rem", letterSpacing: "-0.03em" }}
                >
                  KES 1,000
                </span>
                <span className="small" style={{ color: "#64748B" }}>
                  {" "}
                  / month
                </span>
              </div>

              <ul
                className="list-unstyled small mb-4 d-flex flex-column gap-2"
                style={{ color: "#475569" }}
              >
                <li className="d-flex align-items-center">
                  <CheckIcon /> Up to 10 active property listings
                </li>
                <li className="d-flex align-items-center">
                  <CheckIcon /> Featured placement in search results
                </li>
                <li className="d-flex align-items-center">
                  <CheckIcon /> Verified Landlord badge
                </li>
              </ul>

              <button
                type="button"
                className="btn w-100 mt-auto fw-medium text-white"
                disabled={loadingPlan !== null}
                onClick={() => handlePayment("Pro", 1000)}
                style={{
                  backgroundColor: "#059669",
                  border: "none",
                  borderRadius: "10px",
                  padding: "0.65rem",
                }}
              >
                {loadingPlan === "Pro"
                  ? "Sending M-Pesa Prompt..."
                  : "Choose Pro Plan"}
              </button>
            </div>
          </div>

          {/* Tier 3: Agency Unlimited */}
          <div className="col">
            <div
              className="h-100 p-4 rounded-4 d-flex flex-column bg-white"
              style={{ border: "1px solid #E2E8F0" }}
            >
              <div className="mb-3">
                <h5
                  className="fw-semibold mb-1"
                  style={{ fontSize: "1.1rem", color: "#0F172A" }}
                >
                  Agency Unlimited
                </h5>
                <p className="mb-0 small" style={{ color: "#64748B" }}>
                  For property managers & agencies
                </p>
              </div>

              <div
                className="my-3 pb-3"
                style={{ borderBottom: "1px solid #F1F5F9" }}
              >
                <span
                  className="fw-bold"
                  style={{ fontSize: "2.1rem", letterSpacing: "-0.03em" }}
                >
                  KES 3,000
                </span>
                <span className="small" style={{ color: "#64748B" }}>
                  {" "}
                  / month
                </span>
              </div>

              <ul
                className="list-unstyled small mb-4 d-flex flex-column gap-2"
                style={{ color: "#475569" }}
              >
                <li className="d-flex align-items-center">
                  <CheckIcon /> Unlimited active property listings
                </li>
                <li className="d-flex align-items-center">
                  <CheckIcon /> Top homepage & category spotlight
                </li>
                <li className="d-flex align-items-center">
                  <CheckIcon /> Priority tenant lead alerts
                </li>
              </ul>

              <button
                type="button"
                className="btn w-100 mt-auto fw-medium"
                disabled={loadingPlan !== null}
                onClick={() => handlePayment("Agency", 3000)}
                style={{
                  backgroundColor: "#0F172A",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "10px",
                  padding: "0.65rem",
                }}
              >
                {loadingPlan === "Agency"
                  ? "Sending M-Pesa Prompt..."
                  : "Choose Agency Plan"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Restored Property Submission Form */}
      <section id="list-property" className="container py-5 mb-5">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">
            <div
              className="p-4 p-md-5 rounded-4 bg-white"
              style={{
                border: "1px solid #E2E8F0",
                boxShadow: "0 10px 30px -10px rgba(15, 23, 42, 0.04)",
              }}
            >
              <div
                className="mb-4 pb-2"
                style={{ borderBottom: "1px solid #F1F5F9" }}
              >
                <h2
                  className="fw-bold mb-1"
                  style={{
                    fontSize: "1.65rem",
                    letterSpacing: "-0.02em",
                    color: "#0F172A",
                  }}
                >
                  List your property
                </h2>
                <p className="mb-0 small" style={{ color: "#64748B" }}>
                  Fill in the details below to publish your rental unit on Pata
                  Keja.
                </p>
              </div>

              <form onSubmit={handleSubmit} encType="multipart/form-data">
                <div className="row g-3">
                  {/* Property Title */}
                  <div className="col-12 col-md-7">
                    <label
                      htmlFor="title"
                      className="form-label fw-medium small"
                      style={{ color: "#334155" }}
                    >
                      Property Title
                    </label>
                    <input
                      type="text"
                      id="title"
                      name="title"
                      className="form-control"
                      placeholder="e.g. Spacious 1 Bedroom Apartment"
                      style={inputStyle}
                      required
                    />
                  </div>

                  {/* Property Type */}
                  <div className="col-12 col-md-5">
                    <label
                      htmlFor="property_type"
                      className="form-label fw-medium small"
                      style={{ color: "#334155" }}
                    >
                      Property Type
                    </label>
                    <select
                      id="property_type"
                      name="property_type"
                      className="form-select"
                      style={inputStyle}
                      required
                    >
                      <option value="">Select type...</option>
                      <option value="Bedsitter">Bedsitter</option>
                      <option value="Single Room">Single Room</option>
                      <option value="1 Bedroom">1 Bedroom</option>
                      <option value="2 Bedroom">2 Bedroom</option>
                      <option value="3+ Bedroom">3+ Bedroom</option>
                      <option value="Airbnb / Furnished">
                        Airbnb / Furnished
                      </option>
                      <option value="Commercial">Commercial Space</option>
                    </select>
                  </div>

                  {/* Location */}
                  <div className="col-12 col-md-6">
                    <label
                      htmlFor="location"
                      className="form-label fw-medium small"
                      style={{ color: "#334155" }}
                    >
                      Location / Neighborhood
                    </label>
                    <input
                      type="text"
                      id="location"
                      name="location"
                      className="form-control"
                      placeholder="e.g. Kilimani, Westlands, Roysambu"
                      style={inputStyle}
                      required
                    />
                  </div>

                  {/* Monthly Rent */}
                  <div className="col-12 col-md-6">
                    <label
                      htmlFor="price"
                      className="form-label fw-medium small"
                      style={{ color: "#334155" }}
                    >
                      Monthly Rent (KES)
                    </label>
                    <input
                      type="number"
                      id="price"
                      name="price"
                      className="form-control"
                      placeholder="e.g. 25000"
                      min="0"
                      style={inputStyle}
                      required
                    />
                  </div>

                  {/* Caretaker / Landlord Contact */}
                  <div className="col-12">
                    <label
                      htmlFor="contact"
                      className="form-label fw-medium small"
                      style={{ color: "#334155" }}
                    >
                      Landlord / Caretaker Phone Number
                    </label>
                    <input
                      type="tel"
                      id="contact"
                      name="contact"
                      className="form-control"
                      placeholder="e.g. 0712 345 678"
                      style={inputStyle}
                      required
                    />
                  </div>

                  {/* Amenities Checkboxes */}
                  <div className="col-12 mt-3">
                    <label
                      className="form-label fw-medium small d-block mb-2"
                      style={{ color: "#334155" }}
                    >
                      Available Amenities
                    </label>
                    <div className="row row-cols-2 row-cols-sm-4 g-2">
                      {amenitiesList.map((amenity) => (
                        <div className="col" key={amenity}>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              name="amenities"
                              value={amenity}
                              id={`amenity-${amenity}`}
                            />
                            <label
                              className="form-check-label small"
                              htmlFor={`amenity-${amenity}`}
                              style={{ color: "#475569" }}
                            >
                              {amenity}
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="col-12 mt-3">
                    <label
                      htmlFor="description"
                      className="form-label fw-medium small"
                      style={{ color: "#334155" }}
                    >
                      Description & Deposit Terms
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows="3"
                      className="form-control"
                      placeholder="Mention deposit requirements, water availability, proximity to stages, etc."
                      style={inputStyle}
                      required
                    />
                  </div>

                  {/* Image Upload */}
                  <div className="col-12 mt-3">
                    <label
                      htmlFor="image"
                      className="form-label fw-medium small"
                      style={{ color: "#334155" }}
                    >
                      Property Photo
                    </label>
                    <input
                      type="file"
                      id="image"
                      name="image"
                      accept="image/*"
                      className="form-control"
                      style={inputStyle}
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="col-12 mt-4">
                    <button
                      type="submit"
                      className="btn w-100 fw-medium text-white"
                      disabled={uploading}
                      style={{
                        backgroundColor: "#059669",
                        border: "none",
                        borderRadius: "10px",
                        padding: "0.75rem",
                        fontSize: "1rem",
                      }}
                    >
                      {uploading
                        ? "Publishing Property..."
                        : "Publish Property"}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Landlords;

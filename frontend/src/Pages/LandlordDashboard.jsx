import { useState } from "react";
import { Link } from "react-router-dom";

function LandlordDashboard() {
  const [phoneInput, setPhoneInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [dashboard, setDashboard] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [newPrice, setNewPrice] = useState("");

  const fetchDashboard = async (e) => {
    if (e) e.preventDefault();
    if (!phoneInput.trim()) {
      alert("Enter your registered landlord phone number to load your dashboard.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:8000/api/dashboard/?phone=${encodeURIComponent(phoneInput.trim())}`
      );
      const data = await response.json();

      if (response.ok) {
        setDashboard(data);
      } else {
        alert(data.error || "Could not load dashboard.");
      }
    } catch (error) {
      console.error("Dashboard fetch error:", error);
      alert("Could not connect to Django server on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePrice = async (propId) => {
    if (!newPrice.trim()) return;

    try {
      const response = await fetch(
        `http://localhost:8000/api/properties/${propId}/update/`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ price: newPrice }),
        }
      );
      const data = await response.json();

      if (response.ok) {
        setDashboard((prev) => ({
          ...prev,
          properties: prev.properties.map((p) =>
            p.id === propId ? { ...p, price: data.price } : p
          ),
        }));
        setEditingId(null);
        setNewPrice("");
      } else {
        alert(data.error || "Failed to update price.");
      }
    } catch (error) {
      console.error("Update error:", error);
      alert("Server error while updating rent.");
    }
  };

  const handleDelete = async (propId, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return;

    try {
      const response = await fetch(
        `http://localhost:8000/api/properties/${propId}/delete/`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        setDashboard((prev) => ({
          ...prev,
          properties: prev.properties.filter((p) => p.id !== propId),
        }));
      } else {
        alert("Failed to delete property.");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Server error while deleting property.");
    }
  };




    // Place inside LandlordDashboard() right before return (...)
  const usedCount = dashboard?.properties?.length || 0;
  const maxLimit = dashboard?.landlord?.max_listings ?? 3; // Default 3 on Free plan
  const remainingCount =
    maxLimit === null ? "Unlimited" : Math.max(0, maxLimit - usedCount);
  const usagePercent =
    maxLimit === null ? 0 : Math.min(100, Math.round((usedCount / maxLimit) * 100));


  return (
    <div style={{ backgroundColor: "#F8FAFC", minHeight: "85vh", color: "#0F172A" }}>
      <div className="container py-5">
        {/* Header & Quick Actions */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
          <div>
            <span
              className="d-inline-block rounded-pill px-3 py-1 mb-2 fw-medium"
              style={{
                backgroundColor: "#ECFDF5",
                color: "#059669",
                fontSize: "0.8rem",
              }}
            >
              Property Management Portal
            </span>
            <h1
              className="fw-bold mb-1"
              style={{ fontSize: "1.9rem", letterSpacing: "-0.02em" }}
            >
              Landlord Dashboard
            </h1>
            <p className="mb-0 small" style={{ color: "#64748B" }}>
              Track your active listings, update monthly rent, and monitor your M-Pesa subscription tier.
            </p>
          </div>

          <div className="d-flex gap-2">
            <Link
              to="/landlords#subscriptions"
              className="btn fw-medium px-3 py-2"
              style={{
                backgroundColor: "#FFFFFF",
                color: "#0F172A",
                border: "1px solid #CBD5E1",
                borderRadius: "10px",
                fontSize: "0.9rem",
              }}
            >
              Upgrade Plan
            </Link>
            <Link
              to="/landlords#list-property"
              className="btn fw-medium text-white px-3 py-2"
              style={{
                backgroundColor: "#059669",
                border: "none",
                borderRadius: "10px",
                fontSize: "0.9rem",
              }}
            >
              + Add New Property
            </Link>
          </div>
        </div>

        {/* Account Lookup Bar */}
        <div
          className="p-4 rounded-4 bg-white mb-4"
          style={{ border: "1px solid #E2E8F0" }}
        >
          <form onSubmit={fetchDashboard} className="row g-3 align-items-end">
            <div className="col-12 col-md-8 col-lg-5">
              <label
                htmlFor="dashboard-phone"
                className="form-label fw-medium small mb-1"
                style={{ color: "#334155" }}
              >
                Registered Phone Number
              </label>
              <input
                type="tel"
                id="dashboard-phone"
                className="form-control"
                placeholder="e.g. 0712 345 678"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                style={{
                  borderColor: "#CBD5E1",
                  borderRadius: "10px",
                  padding: "0.6rem 0.85rem",
                  boxShadow: "none",
                }}
                required
              />
            </div>
            <div className="col-12 col-md-4 col-lg-3">
              <button
                type="submit"
                disabled={loading}
                className="btn w-100 fw-medium text-white"
                style={{
                  backgroundColor: "#0F172A",
                  border: "none",
                  borderRadius: "10px",
                  padding: "0.62rem",
                }}
              >
                {loading ? "Loading..." : "Load My Dashboard"}
              </button>
            </div>
          </form>
        </div>

        {/* Dashboard Content (Shown once phone is loaded) */}
        {dashboard && (
          <>
            {/* 4 Summary Stat Cards */}
            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4 mb-5">
              <div className="col">
                <div
                  className="p-4 rounded-4 bg-white h-100"
                  style={{ border: "1px solid #E2E8F0" }}
                >
                  <span className="small d-block mb-1" style={{ color: "#64748B" }}>
                    Account Holder
                  </span>
                  <h4 className="fw-bold mb-1" style={{ fontSize: "1.25rem" }}>
                    {dashboard.landlord.name}
                  </h4>
                  <span className="small" style={{ color: "#059669" }}>
                    {dashboard.landlord.role} • {dashboard.landlord.phone}
                  </span>
                </div>
              </div>

              <div className="col">
                <div
                  className="p-4 rounded-4 bg-white h-100"
                  style={{ border: "1px solid #E2E8F0" }}
                >
                  <span className="small d-block mb-1" style={{ color: "#64748B" }}>
                    Active Listings
                  </span>
                  <h4 className="fw-bold mb-1" style={{ fontSize: "1.65rem" }}>
                    {usedCount}
                  </h4>
                  <span className="small" style={{ color: "#64748B" }}>
                    Published units on Pata Keja
                  </span>
                </div>
              </div>

              <div className="col">
                <div
                  className="p-4 rounded-4 bg-white h-100"
                  style={{ border: "1px solid #E2E8F0" }}
                >
                  <span className="small d-block mb-1" style={{ color: "#64748B" }}>
                    Current Subscription
                  </span>
                  <h4
                    className="fw-bold mb-1"
                    style={{ fontSize: "1.45rem", color: "#059669" }}
                  >
                    {dashboard.landlord.plan} Starter
                  </h4>
                  <span className="small" style={{ color: "#64748B" }}>
                    {dashboard.landlord.plan === "Starter"
                      ? "Free tier (2 units max)"
                      : "M-Pesa verified tier"}
                  </span>
                </div>
              </div>

              <div className="col">
                <div
                  className="p-4 rounded-4 bg-white h-100"
                  style={{ border: "1px solid #E2E8F0" }}
                >
                  <span className="small d-block mb-1" style={{ color: "#64748B" }}>
                    Remaining Listing Slots
                  </span>
                  <h4 className="fw-bold mb-1" style={{ fontSize: "1.65rem" }}>
                    {remainingCount}
                  </h4>
                  <span className="small" style={{ color: "#64748B" }}>
                    {maxLimit === null
                      ? "Unlimited uploads enabled"
                      : `Out of ${maxLimit} allowed`}
                  </span>
                </div>
              </div>
            </div>

            {/* My Properties Management Section */}
            <div
              className="p-4 rounded-4 bg-white"
              style={{ border: "1px solid #E2E8F0" }}
            >
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h3
                  className="fw-bold mb-0"
                  style={{ fontSize: "1.25rem", color: "#0F172A" }}
                >
                  My Uploaded Properties ({usedCount})
                </h3>
              </div>

              {dashboard.properties.length === 0 ? (
                <div className="text-center py-5">
                  <p className="mb-3" style={{ color: "#64748B" }}>
                    No properties found under <strong>{dashboard.landlord.phone}</strong> yet.
                  </p>
                  <Link
                    to="/landlords#list-property"
                    className="btn fw-medium text-white px-4 py-2"
                    style={{
                      backgroundColor: "#059669",
                      borderRadius: "10px",
                    }}
                  >
                    Upload Your First Property
                  </Link>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table align-middle mb-0">
                    <thead>
                      <tr
                        className="small text-uppercase"
                        style={{ color: "#64748B", borderColor: "#E2E8F0" }}
                      >
                        <th>Property</th>
                        <th>Category</th>
                        <th>Location</th>
                        <th>Monthly Rent / Price</th>
                        <th>Date Listed</th>
                        <th className="text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dashboard.properties.map((prop) => (
                        <tr key={prop.id} style={{ borderColor: "#F1F5F9" }}>
                          <td>
                            <div className="d-flex align-items-center gap-3">
                              {prop.image ? (
                                <img
                                  src={prop.image}
                                  alt={prop.title}
                                  width="56"
                                  height="46"
                                  className="rounded-3"
                                  style={{ objectFit: "cover" }}
                                />
                              ) : (
                                <div
                                  className="rounded-3 bg-light d-flex align-items-center justify-content-center small text-muted"
                                  style={{ width: "56px", height: "46px" }}
                                >
                                  No img
                                </div>
                              )}
                              <div>
                                <div className="fw-semibold" style={{ color: "#0F172A" }}>
                                  {prop.title}
                                </div>
                                <div className="small text-muted">
                                  {prop.amenities || "Standard utilities"}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span
                              className="rounded-pill px-2 py-1 fw-medium"
                              style={{
                                backgroundColor: "#F1F5F9",
                                color: "#334155",
                                fontSize: "0.78rem",
                              }}
                            >
                              {prop.property_type}
                            </span>
                          </td>
                          <td className="small" style={{ color: "#475569" }}>
                            {prop.location}
                          </td>
                          <td>
                            {editingId === prop.id ? (
                              <div className="d-flex gap-1" style={{ maxWidth: "180px" }}>
                                <input
                                  type="number"
                                  className="form-control form-control-sm"
                                  value={newPrice}
                                  onChange={(e) => setNewPrice(e.target.value)}
                                  placeholder="New KES"
                                />
                                <button
                                  type="button"
                                  className="btn btn-sm btn-success"
                                  onClick={() => handleUpdatePrice(prop.id)}
                                >
                                  Save
                                </button>
                              </div>
                            ) : (
                              <span className="fw-semibold" style={{ color: "#0F172A" }}>
                                KSh {Number(prop.price).toLocaleString()}
                              </span>
                            )}
                          </td>
                          <td className="small text-muted">{prop.created_at}</td>
                          <td className="text-end">
                            <div className="d-inline-flex gap-2">
                              <button
                                type="button"
                                className="btn btn-sm fw-medium"
                                onClick={() => {
                                  setEditingId(editingId === prop.id ? null : prop.id);
                                  setNewPrice(prop.price);
                                }}
                                style={{
                                  backgroundColor: "#F8FAFC",
                                  color: "#0F172A",
                                  border: "1px solid #CBD5E1",
                                  borderRadius: "8px",
                                }}
                              >
                                {editingId === prop.id ? "Cancel" : "Edit Rent"}
                              </button>
                              <button
                                type="button"
                                className="btn btn-sm fw-medium"
                                onClick={() => handleDelete(prop.id, prop.title)}
                                style={{
                                  backgroundColor: "#FEF2F2",
                                  color: "#DC2626",
                                  border: "1px solid #FECACA",
                                  borderRadius: "8px",
                                }}
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default LandlordDashboard;

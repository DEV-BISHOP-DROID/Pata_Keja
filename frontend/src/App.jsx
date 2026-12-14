import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";

import Home from "./Pages/Home";
import Listing from "./Pages/Listing";
import Landlords from "./Pages/Landlords";
import LandlordDashboard from "./Pages/LandlordDashboard";
import Register from "./Pages/Register";

const UserIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#059669"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const LogoutIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="me-1"
  >
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const syncUser = () => {
      try {
        const saved = localStorage.getItem("patakeja_user");
        setUser(saved ? JSON.parse(saved) : null);
      } catch {
        setUser(null);
      }
    };

    syncUser();
    window.addEventListener("storage", syncUser);
    return () => window.removeEventListener("storage", syncUser);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("patakeja_user");
    setUser(null);
    navigate("/register");
  };

  const navLinkStyle = ({ isActive }) => ({
    color: isActive ? "#059669" : "#334155",
    backgroundColor: isActive ? "#ECFDF5" : "transparent",
    fontSize: "0.94rem",
    transition: "all 0.2s ease",
  });

  return (
    <div
      className="d-flex flex-column min-vh-100"
      style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}
    >
      {/* Responsive Sticky Navbar */}
      <nav
        className="navbar navbar-expand-lg navbar-light bg-white sticky-top py-3"
        style={{
          borderBottom: "1px solid #E2E8F0",
          backdropFilter: "blur(8px)",
        }}
      >
        <div className="container">
          <Link
            className="navbar-brand d-flex align-items-center gap-2 fw-bold fs-4"
            to="/"
            style={{ color: "#0F172A", letterSpacing: "-0.02em" }}
          >
            <img
              src="/Images/favicon.png"
              alt="Pata Keja Logo"
              width="36"
              height="36"
              className="d-inline-block align-text-top rounded-3"
            />
            <span>
              Pata <span style={{ color: "#059669" }}>Keja</span>
            </span>
          </Link>

          <button
            className="navbar-toggler border-0 shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#kejahubNavbar"
            aria-controls="kejahubNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse justify-content-end"
            id="kejahubNavbar"
          >
            <div className="navbar-nav gap-1 gap-lg-2 align-items-lg-center mt-3 mt-lg-0">
              <NavLink
                className="nav-link fw-medium px-3 py-2 rounded-pill"
                style={navLinkStyle}
                to="/"
                end
              >
                Home
              </NavLink>
              <NavLink
                className="nav-link fw-medium px-3 py-2 rounded-pill"
                style={navLinkStyle}
                to="/listing"
              >
                Listing
              </NavLink>
              <NavLink
                className="nav-link fw-medium px-3 py-2 rounded-pill"
                style={navLinkStyle}
                to="/landlords"
              >
                Landlords
              </NavLink>
              <NavLink
                className="nav-link fw-medium px-3 py-2 rounded-pill"
                style={navLinkStyle}
                to="/dashboard"
              >
                Dashboard
              </NavLink>

              {/* Logged-in User Icon Badge & Logout Button */}
              {user ? (
                <div className="d-flex flex-wrap align-items-center gap-2 ms-lg-3 mt-2 mt-lg-0">
                  <div
                    className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill"
                    style={{
                      backgroundColor: "#F8FAFC",
                      border: "1px solid #CBD5E1",
                      fontSize: "0.85rem",
                    }}
                  >
                    <span
                      className="d-inline-flex align-items-center justify-content-center rounded-circle"
                      style={{
                        width: "26px",
                        height: "26px",
                        backgroundColor: "#ECFDF5",
                        border: "1px solid #A7F3D0",
                      }}
                    >
                      <UserIcon />
                    </span>

                    <span className="fw-semibold" style={{ color: "#0F172A" }}>
                      {user.firstName || user.email}
                    </span>

                    <span
                      className="rounded-pill px-2 py-0 text-capitalize fw-medium"
                      style={{
                        backgroundColor: "#ECFDF5",
                        color: "#059669",
                        fontSize: "0.75rem",
                      }}
                    >
                      {user.role || "Member"}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn btn-sm fw-medium px-3 py-2 rounded-pill d-inline-flex align-items-center"
                    style={{
                      backgroundColor: "#FEF2F2",
                      color: "#DC2626",
                      border: "1px solid #FECACA",
                      fontSize: "0.85rem",
                    }}
                  >
                    <LogoutIcon />
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  className="btn fw-medium px-4 py-2 rounded-pill ms-lg-2 mt-2 mt-lg-0 text-white"
                  to="/register"
                  style={{
                    backgroundColor: "#059669",
                    fontSize: "0.92rem",
                    border: "none",
                  }}
                >
                  Register / Login
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Top Announcement Bar */}
      <div
        className="py-2 px-3 text-center"
        style={{
          backgroundColor: "#F8FAFC",
          borderBottom: "1px solid #E2E8F0",
          color: "#475569",
          fontSize: "0.85rem",
        }}
      >
        <div className="container">
          {user ? (
            <span>
              Signed in as <strong>{user.firstName || user.email}</strong> (
              {user.email}) •{" "}
              <Link
                to="/dashboard"
                className="fw-semibold text-decoration-none"
                style={{ color: "#059669" }}
              >
                Open your Dashboard
              </Link>{" "}
              or click <strong>Logout</strong> above to switch accounts.
            </span>
          ) : (
            <span>
              Browse verified Kenyan homes with constant water &amp; zero viewing
              fees • Landlords:{" "}
              <Link
                to="/landlords"
                className="fw-semibold text-decoration-none"
                style={{ color: "#059669" }}
              >
                List your vacant units
              </Link>{" "}
              or manage them in your{" "}
              <Link
                to="/dashboard"
                className="fw-semibold text-decoration-none"
                style={{ color: "#059669" }}
              >
                Dashboard
              </Link>
              .
            </span>
          )}
        </div>
      </div>

      {/* Main Routes */}
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listing" element={<Listing />} />
          <Route path="/landlords" element={<Landlords />} />
          <Route path="/dashboard" element={<LandlordDashboard />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer
        className="mt-5 pt-5 pb-4"
        style={{
          backgroundColor: "#F8FAFC",
          borderTop: "1px solid #E2E8F0",
        }}
      >
        <div className="container">
          <div className="text-center mb-5">
            <h2
              className="fw-bold mb-2"
              style={{
                color: "#0F172A",
                letterSpacing: "-0.02em",
                fontSize: "1.65rem",
              }}
            >
              Pata <span style={{ color: "#059669" }}>Keja</span>
            </h2>
            <p
              className="mx-auto mb-0"
              style={{
                maxWidth: "600px",
                color: "#64748B",
                fontSize: "0.95rem",
                lineHeight: "1.6",
              }}
            >
              Connecting Kenyan tenants directly with verified landlords and
              caretakers across Nairobi and Kenya—with zero viewing fees.
            </p>
          </div>

          <div className="row row-cols-1 row-cols-md-3 g-4 mb-5">
            <div className="col">
              <div
                className="h-100 p-4 rounded-4 bg-white"
                style={{ border: "1px solid #E2E8F0" }}
              >
                <h6 className="fw-semibold mb-3" style={{ color: "#0F172A" }}>
                  Popular Areas
                </h6>
                <ul
                  className="list-unstyled small mb-0 d-flex flex-column gap-2"
                  style={{ color: "#64748B" }}
                >
                  <li>Westlands &amp; Loresho</li>
                  <li>Kilimani &amp; Kileleshwa</li>
                  <li>Ruaka &amp; Limuru Road</li>
                  <li>Roysambu &amp; Thika Road</li>
                  <li>Syokimau &amp; Mombasa Road</li>
                </ul>
              </div>
            </div>

            <div className="col">
              <div
                className="h-100 p-4 rounded-4 bg-white"
                style={{ border: "1px solid #E2E8F0" }}
              >
                <h6 className="fw-semibold mb-3" style={{ color: "#0F172A" }}>
                  Popular Categories
                </h6>
                <ul
                  className="list-unstyled small mb-0 d-flex flex-column gap-2"
                  style={{ color: "#64748B" }}
                >
                  <li>1–3 Bedrooms</li>
                  <li>Studio Apartments</li>
                  <li>Commercial Spaces</li>
                  <li>Homes for Sale</li>
                  <li>Airbnbs &amp; Short Stays</li>
                </ul>
              </div>
            </div>

            <div className="col">
              <div
                className="h-100 p-4 rounded-4 bg-white d-flex flex-column"
                style={{ border: "1px solid #E2E8F0" }}
              >
                <h6 className="fw-semibold mb-3" style={{ color: "#0F172A" }}>
                  Contact &amp; Support
                </h6>
                <ul
                  className="list-unstyled small mb-4 d-flex flex-column gap-2"
                  style={{ color: "#64748B" }}
                >
                  <li>Location: Nairobi, Kenya</li>
                  <li>Phone / WhatsApp: +254 740 383 664</li>
                  <li>Email: support@patakeja.co.ke</li>
                </ul>
                <Link
                  to="/landlords"
                  className="btn w-100 mt-auto fw-medium rounded-pill"
                  style={{
                    backgroundColor: "#ECFDF5",
                    color: "#059669",
                    border: "1px solid #A7F3D0",
                    fontSize: "0.9rem",
                  }}
                >
                  List Your Property Free
                </Link>
              </div>
            </div>
          </div>

          <div
            className="pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 small"
            style={{ borderTop: "1px solid #E2E8F0", color: "#64748B" }}
          >
            <div>
              <span>Privacy Policy</span>
              <span className="mx-2">•</span>
              <span>Terms of Service</span>
              <span className="mx-2">•</span>
              <span>Report a Listing</span>
            </div>
            <div>© 2026 Pata Keja. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

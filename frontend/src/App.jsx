import "./App.css";

import Home from "./Pages/Home";
{
  /*import How from "./Pages/How";*/
}
{
  /*import Safety from "./Pages/Safety";*/
}
import Listing from "./Pages/Listing";
import Landlords from "./Pages/Landlords";
import Register from "./Pages/Register";

// Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Navigation
import { Routes, Route, Link, NavLink } from "react-router-dom";

function App() {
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
      {/* Clean Sticky Navigation */}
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
              src="Images/favicon.png"
              alt="Pata Keja Logo"
              width="36"
              height="36"
              className="d-inline-block align-text-top rounded-3"
            />
            <span>
              Pata <span style={{ color: "#059669" }}>Keja</span>
            </span>
          </Link>

          {/* Mobile Toggle Button */}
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

          {/* Collapsible Links */}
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
              {/*<NavLink
                className="nav-link fw-medium px-3 py-2 rounded-pill"
                style={navLinkStyle}
                to="/how"
              >
                How It Works
                </NavLink>*/}
              {/*} <NavLink
                className="nav-link fw-medium px-3 py-2 rounded-pill"
                style={navLinkStyle}
                to="/safety"
              >
                Safety Tips
              </NavLink>*/}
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

              <Link
                className="btn fw-medium px-4 py-2 rounded-pill ms-lg-2 mt-2 mt-lg-0 text-white"
                to="/register"
                style={{
                  backgroundColor: "#059669",
                  fontSize: "0.92rem",
                  border: "none",
                }}
              >
                Register
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Quiet, Modern Top Announcement Bar */}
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
          <span>
            Looking for a Keja? Browse verified apartments with constant water
            &amp; security • Are you a Landlord or Caretaker?{" "}
            <Link
              to="/landlords"
              className="fw-semibold text-decoration-none"
              style={{ color: "#059669" }}
            >
              List your vacant units for free
            </Link>{" "}
            and get verified tenants fast!
          </span>
        </div>
      </div>

      {/* Main Page Content */}
      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          {/*<Route path="/how" element={<How />} />
          <Route path="/safety" element={<Safety />} />*/}
          <Route path="/listing" element={<Listing />} />
          <Route path="/landlords" element={<Landlords />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>

      {/* Modern, Understated Footer */}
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
              caretakers. Find real-time vacant homes, Airbnbs, and commercial
              spaces across Kenya—with zero viewing fees.
            </p>
          </div>

          <div className="row row-cols-1 row-cols-md-3 g-4 mb-5">
            {/* Popular Areas */}
            <div className="col">
              <div
                className="h-100 p-4 rounded-4 bg-white"
                style={{ border: "1px solid #E2E8F0" }}
              >
                <h6
                  className="fw-semibold mb-3"
                  style={{ color: "#0F172A", fontSize: "1rem" }}
                >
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

            {/* Popular Categories */}
            <div className="col">
              <div
                className="h-100 p-4 rounded-4 bg-white"
                style={{ border: "1px solid #E2E8F0" }}
              >
                <h6
                  className="fw-semibold mb-3"
                  style={{ color: "#0F172A", fontSize: "1rem" }}
                >
                  Popular Categories
                </h6>
                <ul
                  className="list-unstyled small mb-0 d-flex flex-column gap-2"
                  style={{ color: "#64748B" }}
                >
                  <li>1-3 Bedrooms</li>
                  <li>Studio Apartments</li>
                  <li>Commercial Spaces</li>
                  <li>Homes for Sale</li>
                  <li>Airbnbs &amp; Short Stays</li>
                </ul>
              </div>
            </div>

            {/* Contact & Support */}
            <div className="col">
              <div
                className="h-100 p-4 rounded-4 bg-white d-flex flex-column"
                style={{ border: "1px solid #E2E8F0" }}
              >
                <h6
                  className="fw-semibold mb-3"
                  style={{ color: "#0F172A", fontSize: "1rem" }}
                >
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

          {/* Bottom Legal & Copyright Bar */}
          <div
            className="pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 small"
            style={{
              borderTop: "1px solid #E2E8F0",
              color: "#64748B",
            }}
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

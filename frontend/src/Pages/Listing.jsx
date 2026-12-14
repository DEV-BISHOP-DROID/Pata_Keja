import "./Listing.css";

function Listing() {
  const cardStyle = {
    border: "1px solid #E2E8F0",
    boxShadow: "0 4px 16px -4px rgba(15, 23, 42, 0.04)",
  };

  const imageStyle = {
    height: "215px",
    objectFit: "cover",
  };

  const buttonStyle = {
    backgroundColor: "#059669",
    color: "#FFFFFF",
    borderRadius: "10px",
    padding: "0.65rem",
    border: "none",
  };

  const sectionHeaderStyle = {
    fontSize: "1.55rem",
    letterSpacing: "-0.02em",
    color: "#0F172A",
  };

  const badgeStyle = {
    backgroundColor: "#ECFDF5",
    color: "#059669",
    fontSize: "0.78rem",
  };

  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}>
      {/* Page Intro */}
      <section className="container pt-5 pb-4 text-center">
        <div className="mx-auto" style={{ maxWidth: "700px" }}>
          <span
            className="d-inline-block rounded-pill px-3 py-1 mb-3 fw-medium"
            style={{
              backgroundColor: "#F1F5F9",
              color: "#475569",
              fontSize: "0.85rem",
            }}
          >
            Verified &amp; Ready for Move-In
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
            Available Spaces Ready for Move-In
          </h1>

          <p
            className="mx-auto mb-4"
            style={{
              fontSize: "1.05rem",
              lineHeight: "1.65",
              color: "#64748B",
            }}
          >
            Every unit listed here is verified and currently vacant—ready for
            sale or renting. Browse by area, rent, or essentials like borehole
            water and backup power to book your free physical visit.
          </p>

          {/* Subtle Category Jump Links */}
          <div className="d-flex justify-content-center flex-wrap gap-2">
            {[
              { label: "Homes for Sale", href: "#homeforsale" },
              { label: "Apartments", href: "#apartment" },
              { label: "Studios", href: "#studio" },
              { label: "Commercials", href: "#commercial" },
              { label: "Airbnbs", href: "#air" },
              { label: "Penthouses", href: "#pent" },
            ].map((tab) => (
              <a
                key={tab.href}
                href={tab.href}
                className="btn btn-sm fw-medium rounded-pill px-3 py-2"
                style={{
                  backgroundColor: "#F8FAFC",
                  color: "#334155",
                  border: "1px solid #E2E8F0",
                  fontSize: "0.85rem",
                }}
              >
                {tab.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 1: HOMES FOR SALE */}
      <section id="homeforsale" className="container py-5">
        <div
          className="d-flex justify-content-between align-items-end mb-4 pb-2"
          style={{ borderBottom: "1px solid #E2E8F0" }}
        >
          <div>
            <span className="fw-semibold small" style={{ color: "#059669" }}>
              For Sale
            </span>
            <h2 className="fw-bold mb-0" style={sectionHeaderStyle}>
              Homes for Sale
            </h2>
          </div>
        </div>

        <div className="row row-cols-1 row-cols-md-3 g-4">
          {/* Card 1 */}
          <div className="col">
            <div
              className="card h-100 w-100 rounded-4 overflow-hidden bg-white"
              style={cardStyle}
            >
              <img
                className="card-img-top"
                src="Images/sale1.png"
                alt="Kileleshwa 4 Bedroom Home"
                style={imageStyle}
              />
              <div className="card-body d-flex flex-column p-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span
                    className="rounded-pill px-2 py-1 fw-medium"
                    style={badgeStyle}
                  >
                    Kileleshwa
                  </span>
                  <span className="fw-bold" style={{ color: "#0F172A" }}>
                    KSh 24,000,000
                  </span>
                </div>

                <h4
                  className="fw-semibold mb-3"
                  style={{ fontSize: "1.12rem", color: "#0F172A" }}
                >
                  4 Bedroom All-Ensuite Residence
                </h4>

                <ul
                  className="list-unstyled small mb-4 d-flex flex-column gap-2"
                  style={{ color: "#64748B" }}
                >
                  <li>
                    <strong style={{ color: "#334155" }}>Location:</strong>{" "}
                    Kileleshwa
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Size:</strong> 50/100
                    msq
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Specs:</strong> 4
                    bedroom all ensuite | 1 walk-in pantry | Gazebo
                  </li>
                </ul>

                <a
                  href="#contact-owner"
                  className="btn w-100 mt-auto fw-medium"
                  style={buttonStyle}
                >
                  Contact Owner
                </a>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col">
            <div
              className="card h-100 w-100 rounded-4 overflow-hidden bg-white"
              style={cardStyle}
            >
              <img
                className="card-img-top"
                src="Images/matangi.png"
                alt="Matangi Kiambu 3 Bedroom Home"
                style={imageStyle}
              />
              <div className="card-body d-flex flex-column p-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span
                    className="rounded-pill px-2 py-1 fw-medium"
                    style={badgeStyle}
                  >
                    Matangi, Kiambu
                  </span>
                  <span className="fw-bold" style={{ color: "#0F172A" }}>
                    KSh 8,000,000
                  </span>
                </div>

                <h4
                  className="fw-semibold mb-3"
                  style={{ fontSize: "1.12rem", color: "#0F172A" }}
                >
                  3 Bedroom Family Home
                </h4>

                <ul
                  className="list-unstyled small mb-4 d-flex flex-column gap-2"
                  style={{ color: "#64748B" }}
                >
                  <li>
                    <strong style={{ color: "#334155" }}>Location:</strong>{" "}
                    Matangi, Kiambu
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Size:</strong> 50/100
                    m²
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Specs:</strong> 3
                    bedroom | 1 bathroom | Gazebo
                  </li>
                </ul>
                <a
                  href="https://wa.me/ 254740383664"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn w-100 mt-auto fw-medium"
                  style={buttonStyle}
                >
                  Contact Owner
                </a>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col">
            <div
              className="card h-100 w-100 rounded-4 overflow-hidden bg-white"
              style={cardStyle}
            >
              <img
                className="card-img-top"
                src="Images/sale3.png"
                alt="Kenol Muranga 3 Bedroom Home"
                style={imageStyle}
              />
              <div className="card-body d-flex flex-column p-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span
                    className="rounded-pill px-2 py-1 fw-medium"
                    style={badgeStyle}
                  >
                    Kenol, Murang&apos;a
                  </span>
                  <span className="fw-bold" style={{ color: "#0F172A" }}>
                    KSh 8,000,000
                  </span>
                </div>

                <h4
                  className="fw-semibold mb-3"
                  style={{ fontSize: "1.12rem", color: "#0F172A" }}
                >
                  3 Bedroom Compound House
                </h4>

                <ul
                  className="list-unstyled small mb-4 d-flex flex-column gap-2"
                  style={{ color: "#64748B" }}
                >
                  <li>
                    <strong style={{ color: "#334155" }}>Location:</strong>{" "}
                    Kenol, Murang&apos;a
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Size:</strong> 50/100
                    m²
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Specs:</strong> 3
                    bedroom | 1 bathroom | Gazebo
                  </li>
                </ul>

                <a
                  href="#contact-agency"
                  className="btn w-100 mt-auto fw-medium"
                  style={buttonStyle}
                >
                  Contact Agency
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: APARTMENTS FOR RENT */}
      <section id="apartment" className="container py-5">
        <div
          className="d-flex justify-content-between align-items-end mb-4 pb-2"
          style={{ borderBottom: "1px solid #E2E8F0" }}
        >
          <div>
            <span className="fw-semibold small" style={{ color: "#059669" }}>
              Monthly Rentals
            </span>
            <h2 className="fw-bold mb-0" style={sectionHeaderStyle}>
              Apartments for Rent
            </h2>
          </div>
        </div>

        <div className="row row-cols-1 row-cols-md-3 g-4">
          {/* Card 1 */}
          <div className="col">
            <div
              className="card h-100 w-100 rounded-4 overflow-hidden bg-white"
              style={cardStyle}
            >
              <img
                className="card-img-top"
                src="Images/rent1.png"
                alt="The James Westlands"
                style={imageStyle}
              />
              <div className="card-body d-flex flex-column p-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span
                    className="rounded-pill px-2 py-1 fw-medium"
                    style={badgeStyle}
                  >
                    Westlands
                  </span>
                  <span className="fw-bold" style={{ color: "#0F172A" }}>
                    KSh 24,000{" "}
                    <span className="fw-normal small text-muted">/mo</span>
                  </span>
                </div>

                <h4
                  className="fw-semibold mb-3"
                  style={{ fontSize: "1.15rem", color: "#0F172A" }}
                >
                  The James
                </h4>

                <ul
                  className="list-unstyled small mb-4 d-flex flex-column gap-2"
                  style={{ color: "#64748B" }}
                >
                  <li>
                    <strong style={{ color: "#334155" }}>Location:</strong>{" "}
                    Westlands
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Size:</strong> 50 msq
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Specs:</strong> 2
                    bedroom all ensuite
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Deposit:</strong> KSh
                    20,000 refundable
                  </li>
                </ul>

                <a
                  href="#contact-agency"
                  className="btn w-100 mt-auto fw-medium"
                  style={buttonStyle}
                >
                  Contact Agency
                </a>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col">
            <div
              className="card h-100 w-100 rounded-4 overflow-hidden bg-white"
              style={cardStyle}
            >
              <img
                className="card-img-top"
                src="Images/rent2.png"
                alt="Waiyaki Green Estate"
                style={imageStyle}
              />
              <div className="card-body d-flex flex-column p-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span
                    className="rounded-pill px-2 py-1 fw-medium"
                    style={badgeStyle}
                  >
                    Mountain View
                  </span>
                  <span className="fw-bold" style={{ color: "#0F172A" }}>
                    KSh 28,000{" "}
                    <span className="fw-normal small text-muted">/mo</span>
                  </span>
                </div>

                <h4
                  className="fw-semibold mb-3"
                  style={{ fontSize: "1.15rem", color: "#0F172A" }}
                >
                  Waiyaki Green Estate
                </h4>

                <ul
                  className="list-unstyled small mb-4 d-flex flex-column gap-2"
                  style={{ color: "#64748B" }}
                >
                  <li>
                    <strong style={{ color: "#334155" }}>Location:</strong>{" "}
                    Mountain View, Waiyaki Way
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Size:</strong> 50 m²
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Specs:</strong> 3
                    bedroom | 1 bathroom | Balcony
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Deposit:</strong> KSh
                    15,000 non-refundable
                  </li>
                </ul>

                <a
                  href="#contact-agency"
                  className="btn w-100 mt-auto fw-medium"
                  style={buttonStyle}
                >
                  Contact Agency
                </a>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col">
            <div
              className="card h-100 w-100 rounded-4 overflow-hidden bg-white"
              style={cardStyle}
            >
              <img
                className="card-img-top"
                src="Images/rent3.png"
                alt="Ngong Haven"
                style={imageStyle}
              />
              <div className="card-body d-flex flex-column p-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span
                    className="rounded-pill px-2 py-1 fw-medium"
                    style={badgeStyle}
                  >
                    Ngong, Kajiado
                  </span>
                  <span className="fw-bold" style={{ color: "#0F172A" }}>
                    KSh 55,000{" "}
                    <span className="fw-normal small text-muted">/mo</span>
                  </span>
                </div>

                <h4
                  className="fw-semibold mb-3"
                  style={{ fontSize: "1.15rem", color: "#0F172A" }}
                >
                  Ngong Haven
                </h4>

                <ul
                  className="list-unstyled small mb-4 d-flex flex-column gap-2"
                  style={{ color: "#64748B" }}
                >
                  <li>
                    <strong style={{ color: "#334155" }}>Location:</strong>{" "}
                    Ngong, Kajiado
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Size:</strong> 50 m²
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Specs:</strong> 1
                    bedroom | Fully Furnished
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Deposit:</strong> KSh
                    25,000 refundable
                  </li>
                </ul>

                <a
                  href="#contact-agency"
                  className="btn w-100 mt-auto fw-medium"
                  style={buttonStyle}
                >
                  Contact Agency
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: STUDIO APARTMENTS FOR RENT */}
      <section id="studio" className="container py-5 mb-5">
        <div
          className="d-flex justify-content-between align-items-end mb-4 pb-2"
          style={{ borderBottom: "1px solid #E2E8F0" }}
        >
          <div>
            <span className="fw-semibold small" style={{ color: "#059669" }}>
              Affordable Singles &amp; Bedsitters
            </span>
            <h2 className="fw-bold mb-0" style={sectionHeaderStyle}>
              Studio Apartments for Rent
            </h2>
          </div>
        </div>

        <div className="row row-cols-1 row-cols-md-3 g-4">
          {/* Card 1 */}
          <div className="col">
            <div
              className="card h-100 w-100 rounded-4 overflow-hidden bg-white"
              style={cardStyle}
            >
              <img
                className="card-img-top"
                src="Images/studio1.png"
                alt="Umoja Studios"
                style={imageStyle}
              />
              <div className="card-body d-flex flex-column p-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span
                    className="rounded-pill px-2 py-1 fw-medium"
                    style={badgeStyle}
                  >
                    Umoja, Nairobi
                  </span>
                  <span className="fw-bold" style={{ color: "#0F172A" }}>
                    KSh 6,400{" "}
                    <span className="fw-normal small text-muted">/mo</span>
                  </span>
                </div>

                <h4
                  className="fw-semibold mb-3"
                  style={{ fontSize: "1.15rem", color: "#0F172A" }}
                >
                  Umoja Studios
                </h4>

                <ul
                  className="list-unstyled small mb-4 d-flex flex-column gap-2"
                  style={{ color: "#64748B" }}
                >
                  <li>
                    <strong style={{ color: "#334155" }}>Location:</strong>{" "}
                    Umoja, Nairobi
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Size:</strong> 20 msq
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Specs:</strong> 1
                    washroom
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Deposit:</strong> Nil
                  </li>
                </ul>

                <a
                  href="#contact-agency"
                  className="btn w-100 mt-auto fw-medium"
                  style={buttonStyle}
                >
                  Contact Agency
                </a>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col">
            <div
              className="card h-100 w-100 rounded-4 overflow-hidden bg-white"
              style={cardStyle}
            >
              <img
                className="card-img-top"
                src="Images/studio2.png"
                alt="Uthiru Gardens"
                style={imageStyle}
              />
              <div className="card-body d-flex flex-column p-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span
                    className="rounded-pill px-2 py-1 fw-medium"
                    style={badgeStyle}
                  >
                    Uthiru, Waiyaki Way
                  </span>
                  <span className="fw-bold" style={{ color: "#0F172A" }}>
                    KSh 6,000{" "}
                    <span className="fw-normal small text-muted">/mo</span>
                  </span>
                </div>

                <h4
                  className="fw-semibold mb-3"
                  style={{ fontSize: "1.15rem", color: "#0F172A" }}
                >
                  Uthiru Gardens
                </h4>

                <ul
                  className="list-unstyled small mb-4 d-flex flex-column gap-2"
                  style={{ color: "#64748B" }}
                >
                  <li>
                    <strong style={{ color: "#334155" }}>Location:</strong>{" "}
                    Uthiru, Waiyaki Way
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Size:</strong> 20 m²
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Specs:</strong> 1
                    washroom
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Deposit:</strong> KSh
                    5,000 refundable
                  </li>
                </ul>

                <a
                  href="#contact-agency"
                  className="btn w-100 mt-auto fw-medium"
                  style={buttonStyle}
                >
                  Contact Agency
                </a>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col">
            <div
              className="card h-100 w-100 rounded-4 overflow-hidden bg-white"
              style={cardStyle}
            >
              <img
                className="card-img-top"
                src="Images/studio3.png"
                alt="Roysambu Heights Studio"
                style={imageStyle}
              />
              <div className="card-body d-flex flex-column p-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span
                    className="rounded-pill px-2 py-1 fw-medium"
                    style={badgeStyle}
                  >
                    Roysambu, Thika Road
                  </span>
                  <span className="fw-bold" style={{ color: "#0F172A" }}>
                    KSh 8,500{" "}
                    <span className="fw-normal small text-muted">/mo</span>
                  </span>
                </div>

                <h4
                  className="fw-semibold mb-3"
                  style={{ fontSize: "1.15rem", color: "#0F172A" }}
                >
                  Roysambu Court Studios
                </h4>

                <ul
                  className="list-unstyled small mb-4 d-flex flex-column gap-2"
                  style={{ color: "#64748B" }}
                >
                  <li>
                    <strong style={{ color: "#334155" }}>Location:</strong>{" "}
                    Roysambu, Thika Road
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Size:</strong> 22 m²
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Specs:</strong> 1
                    washroom | Balcony | Wi-Fi ready
                  </li>
                  <li>
                    <strong style={{ color: "#334155" }}>Deposit:</strong> KSh
                    8,500 refundable
                  </li>
                </ul>

                <a
                  href="#contact-agency"
                  className="btn w-100 mt-auto fw-medium"
                  style={buttonStyle}
                >
                  Contact Agency
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Listing;

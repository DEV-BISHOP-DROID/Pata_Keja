function Home() {
  return (
    <div style={{ backgroundColor: "#FFFFFF", color: "#0F172A" }}>
      {/* Hero Carousel */}
      <div className="container pt-3">
        <div
          id="pata"
          className="carousel slide overflow-hidden rounded-4"
          data-bs-ride="carousel"
          style={{
            border: "1px solid #E2E8F0",
            boxShadow: "0 12px 32px -8px rgba(15, 23, 42, 0.08)",
          }}
        >
          {/* Indicators/dots */}
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#pata"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            ></button>
            <button
              type="button"
              data-bs-target="#pata"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            ></button>
            <button
              type="button"
              data-bs-target="#pata"
              data-bs-slide-to="2"
              aria-label="Slide 3"
            ></button>
          </div>

          {/* The slideshow/carousel */}
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src="Images/house1.png"
                alt="Pata Keja featured home"
                className="d-block w-100"
                style={{ maxHeight: "480px", objectFit: "cover" }}
              />
            </div>
            <div className="carousel-item">
              <img
                src="Images/house2.png"
                alt="Pata Keja featured apartment"
                className="d-block w-100"
                style={{ maxHeight: "480px", objectFit: "cover" }}
              />
            </div>
            <div className="carousel-item">
              <img
                src="Images/house3.png"
                alt="Pata Keja featured residence"
                className="d-block w-100"
                style={{ maxHeight: "480px", objectFit: "cover" }}
              />
            </div>
          </div>

          {/* Left and right controls/icons */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#pata"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#pata"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
      </div>

      {/* Pata Keja Homepage Header */}
      <section className="container pt-5 pb-3 text-center">
        <div className="mx-auto" style={{ maxWidth: "700px" }}>
          <h1
            className="fw-bold mb-3"
            style={{
              color: "#059669",
              fontSize: "clamp(2.1rem, 4.5vw, 3.1rem)",
              letterSpacing: "-0.03em",
              lineHeight: "1.15",
            }}
          >
            Welcome to Pata Keja
          </h1>
          <p
            className="mx-auto mb-0"
            style={{
              fontSize: "1.08rem",
              lineHeight: "1.65",
              color: "#475569",
              fontWeight: "500",
            }}
          >
            Whether you&apos;re moving to Kilimani, Ruaka, or along Thika Road,
            Pata Keja connects you directly to verified spaces with constant
            water, security, and transparent rent.
          </p>
        </div>
      </section>

      {/* Property Category Cards */}
      <div className="container my-5 px-4">
        <div className="row row-cols-1 row-cols-md-3 g-4">
          <div className="col">
            <div
              className="card h-100 w-100 rounded-4 overflow-hidden bg-white"
              style={{
                border: "1px solid #E2E8F0",
                boxShadow: "0 4px 16px -4px rgba(15, 23, 42, 0.04)",
              }}
            >
              <img
                className="card-img-top"
                src="Images/house1.png"
                alt="Homes"
                style={{ height: "215px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column p-4">
                <h4
                  className="card-title fw-semibold mb-2"
                  style={{ color: "#0F172A", fontSize: "1.2rem" }}
                >
                  Homes
                </h4>
                <p
                  className="card-text mb-4"
                  style={{
                    color: "#64748B",
                    fontSize: "0.94rem",
                    lineHeight: "1.6",
                  }}
                >
                  Own your dream residence discover verified townhouses,
                  maisonettes, and family homes for sale with clean title deeds.
                </p>
                <a
                  href="listing#forsale"
                  className="btn w-100 mt-auto fw-medium"
                  style={{
                    backgroundColor: "#059669",
                    color: "#FFFFFF",
                    borderRadius: "10px",
                    padding: "0.65rem",
                  }}
                >
                  Browse Homes for Sale
                </a>
              </div>
            </div>
          </div>

          <div className="col">
            <div
              className="card h-100 w-100 rounded-4 overflow-hidden bg-white"
              style={{
                border: "1px solid #E2E8F0",
                boxShadow: "0 4px 16px -4px rgba(15, 23, 42, 0.04)",
              }}
            >
              <img
                className="card-img-top"
                src="Images/apartment.png"
                alt="Apartments"
                style={{ height: "215px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column p-4">
                <h4
                  className="card-title fw-semibold mb-2"
                  style={{ color: "#0F172A", fontSize: "1.2rem" }}
                >
                  Apartments
                </h4>
                <p
                  className="card-text mb-4"
                  style={{
                    color: "#64748B",
                    fontSize: "0.94rem",
                    lineHeight: "1.6",
                  }}
                >
                  Spacious 1, 2, and 3-bedroom apartments in secure courts with
                  constant water, ample parking, and 24/7 security.
                </p>
                <a
                  href="listing#apartment"
                  className="btn w-100 mt-auto fw-medium"
                  style={{
                    backgroundColor: "#059669",
                    color: "#FFFFFF",
                    borderRadius: "10px",
                    padding: "0.65rem",
                  }}
                >
                  Browse Apartments
                </a>
              </div>
            </div>
          </div>

          <div className="col">
            <div
              className="card h-100 w-100 rounded-4 overflow-hidden bg-white"
              style={{
                border: "1px solid #E2E8F0",
                boxShadow: "0 4px 16px -4px rgba(15, 23, 42, 0.04)",
              }}
            >
              <img
                className="card-img-top"
                src="Images/studios.png"
                alt="Studios"
                style={{ height: "215px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column p-4">
                <h4
                  className="card-title fw-semibold mb-2"
                  style={{ color: "#0F172A", fontSize: "1.2rem" }}
                >
                  Studios
                </h4>
                <p
                  className="card-text mb-4"
                  style={{
                    color: "#64748B",
                    fontSize: "0.94rem",
                    lineHeight: "1.6",
                  }}
                >
                  Modern open-plan living designed for young professionals,
                  featuring stylish kitchenettes, high-speed Wi-Fi, and easy
                  access to town.
                </p>
                <a
                  href="listing#studio"
                  className="btn w-100 mt-auto fw-medium"
                  style={{
                    backgroundColor: "#059669",
                    color: "#FFFFFF",
                    borderRadius: "10px",
                    padding: "0.65rem",
                  }}
                >
                  Browse Studios
                </a>
              </div>
            </div>
          </div>

          <div className="col">
            <div
              className="card h-100 w-100 rounded-4 overflow-hidden bg-white"
              style={{
                border: "1px solid #E2E8F0",
                boxShadow: "0 4px 16px -4px rgba(15, 23, 42, 0.04)",
              }}
            >
              <img
                className="card-img-top"
                src="Images/commercials.png"
                alt="Commercials"
                style={{ height: "215px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column p-4">
                <h4
                  className="card-title fw-semibold mb-2"
                  style={{ color: "#0F172A", fontSize: "1.2rem" }}
                >
                  Commercials
                </h4>
                <p
                  className="card-text mb-4"
                  style={{
                    color: "#64748B",
                    fontSize: "0.94rem",
                    lineHeight: "1.6",
                  }}
                >
                  Prime retail shops, modern office suites, and stalls in
                  high-foot-traffic locations to launch or grow your business.
                </p>
                <a
                  href="listing#commercial"
                  className="btn w-100 mt-auto fw-medium"
                  style={{
                    backgroundColor: "#059669",
                    color: "#FFFFFF",
                    borderRadius: "10px",
                    padding: "0.65rem",
                  }}
                >
                  Browse Commercials
                </a>
              </div>
            </div>
          </div>

          <div className="col">
            <div
              className="card h-100 w-100 rounded-4 overflow-hidden bg-white"
              style={{
                border: "1px solid #E2E8F0",
                boxShadow: "0 4px 16px -4px rgba(15, 23, 42, 0.04)",
              }}
            >
              <img
                className="card-img-top"
                src="Images/bnb.png"
                alt="Airbnbs & Short Stays"
                style={{ height: "215px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column p-4">
                <h4
                  className="card-title fw-semibold mb-2"
                  style={{ color: "#0F172A", fontSize: "1.2rem" }}
                >
                  Airbnbs & Short Stays
                </h4>
                <p
                  className="card-text mb-4"
                  style={{
                    color: "#64748B",
                    fontSize: "0.94rem",
                    lineHeight: "1.6",
                  }}
                >
                  Fully furnished daily and weekly stays with fast Wi-Fi, smart
                  TVs, and self-check-in—perfect for weekend getaways or
                  business trips.
                </p>
                <a
                  href="listing#air"
                  className="btn w-100 mt-auto fw-medium"
                  style={{
                    backgroundColor: "#059669",
                    color: "#FFFFFF",
                    borderRadius: "10px",
                    padding: "0.65rem",
                  }}
                >
                  Browse BnBs
                </a>
              </div>
            </div>
          </div>

          <div className="col">
            <div
              className="card h-100 w-100 rounded-4 overflow-hidden bg-white"
              style={{
                border: "1px solid #E2E8F0",
                boxShadow: "0 4px 16px -4px rgba(15, 23, 42, 0.04)",
              }}
            >
              <img
                className="card-img-top"
                src="Images/pent.png"
                alt="Penthouses"
                style={{ height: "215px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column p-4">
                <h4
                  className="card-title fw-semibold mb-2"
                  style={{ color: "#0F172A", fontSize: "1.2rem" }}
                >
                  Penthouses
                </h4>
                <p
                  className="card-text mb-4"
                  style={{
                    color: "#64748B",
                    fontSize: "0.94rem",
                    lineHeight: "1.6",
                  }}
                >
                  Luxury top-floor living with panoramic skyline views, private
                  terraces, and high-end finishes in prime neighborhoods.
                </p>
                <a
                  href="listing#pent"
                  className="btn w-100 mt-auto fw-medium"
                  style={{
                    backgroundColor: "#059669",
                    color: "#FFFFFF",
                    borderRadius: "10px",
                    padding: "0.65rem",
                  }}
                >
                  Browse Penthouses
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Explore More Button */}
        <div className="text-center mt-5">
          <a
            href="listing"
            className="btn fw-medium px-4 py-2"
            style={{
              backgroundColor: "#F8FAFC",
              color: "#0F172A",
              border: "1px solid #CBD5E1",
              borderRadius: "10px",
            }}
          >
            Explore more
          </a>
        </div>
      </div>

      {/* Why Pata Keja */}
      <section className="container py-4 my-5">
        <div
          className="p-4 p-md-5 rounded-4"
          style={{
            backgroundColor: "#F8FAFC",
            border: "1px solid #E2E8F0",
          }}
        >
          <div className="text-center mb-5">
            <h2
              className="fw-bold mb-2"
              style={{
                color: "#0F172A",
                fontSize: "1.85rem",
                letterSpacing: "-0.02em",
              }}
            >
              Why Choose <span style={{ color: "#059669" }}>Pata Keja</span>?
            </h2>
            <p
              className="mx-auto mb-0"
              style={{
                maxWidth: "650px",
                color: "#64748B",
                fontSize: "1rem",
                lineHeight: "1.6",
              }}
            >
              House hunting in Kenya shouldn&apos;t feel like a gamble. We
              remove middlemen, fake photos, and wasted trips putting
              transparency back into your hands.
            </p>
          </div>

          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
            <div className="col">
              <div
                className="card h-100 p-3 rounded-4 bg-white"
                style={{ border: "1px solid #E2E8F0" }}
              >
                <div className="card-body">
                  <h5
                    className="fw-semibold mb-2"
                    style={{ color: "#059669", fontSize: "1.05rem" }}
                  >
                    Zero Viewing Fees
                  </h5>
                  <p
                    className="card-text small mb-0"
                    style={{ color: "#64748B", lineHeight: "1.6" }}
                  >
                    Stop paying just to inspect a house. Booking a physical
                    visit with a caretaker or landlord is 100% free.
                  </p>
                </div>
              </div>
            </div>

            <div className="col">
              <div
                className="card h-100 p-3 rounded-4 bg-white"
                style={{ border: "1px solid #E2E8F0" }}
              >
                <div className="card-body">
                  <h5
                    className="fw-semibold mb-2"
                    style={{ color: "#059669", fontSize: "1.05rem" }}
                  >
                    Verified Listings
                  </h5>
                  <p
                    className="card-text small mb-0"
                    style={{ color: "#64748B", lineHeight: "1.6" }}
                  >
                    Every property is checked for real photos, accurate rent
                    pricing, and genuine caretaker or owner contacts.
                  </p>
                </div>
              </div>
            </div>

            <div className="col">
              <div
                className="card h-100 p-3 rounded-4 bg-white"
                style={{ border: "1px solid #E2E8F0" }}
              >
                <div className="card-body">
                  <h5
                    className="fw-semibold mb-2"
                    style={{ color: "#059669", fontSize: "1.05rem" }}
                  >
                    Direct Owner Access
                  </h5>
                  <p
                    className="card-text small mb-0"
                    style={{ color: "#64748B", lineHeight: "1.6" }}
                  >
                    Talk straight to landlords and caretakers without
                    third-party brokers inflating your deposit or monthly rent.
                  </p>
                </div>
              </div>
            </div>

            <div className="col">
              <div
                className="card h-100 p-3 rounded-4 bg-white"
                style={{ border: "1px solid #E2E8F0" }}
              >
                <div className="card-body">
                  <h5
                    className="fw-semibold mb-2"
                    style={{ color: "#059669", fontSize: "1.05rem" }}
                  >
                    Transparent Utilities
                  </h5>
                  <p
                    className="card-text small mb-0"
                    style={{ color: "#64748B", lineHeight: "1.6" }}
                  >
                    Know upfront about constant water, token electricity meters,
                    Wi-Fi readiness, and estate security before visiting.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

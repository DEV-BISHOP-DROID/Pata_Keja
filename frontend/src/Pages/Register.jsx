import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    role: "tenant", // "tenant" or "landlord"
    password: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleReset = () => {
    setFormData({
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      role: "tenant",
      password: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Point these to your Django auth endpoints once created

    const endpoint = isLogin
      ? "http://localhost:8000/api/login/"
      : "http://localhost:8000/api/register/";
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        alert(
          isLogin
            ? "Welcome back to Pata Keja!"
            : "Account created successfully!",
        );
        navigate(formData.role === "landlord" ? "/landlords" : "/listing");
      } else {
        alert(data.error || data.detail || "Authentication failed.");
      }
    } catch (error) {
      console.error("Auth error:", error);
      alert(
        "Could not connect to server. Ensure your Django backend is running and has /api/register/ and /api/login/ endpoints.",
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    borderColor: "#CBD5E1",
    borderRadius: "10px",
    padding: "0.65rem 0.9rem",
    boxShadow: "none",
    fontSize: "0.95rem",
  };

  return (
    <section
      className="py-5"
      style={{ backgroundColor: "#F8FAFC", minHeight: "85vh" }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-xl-10">
            <div
              className="card overflow-hidden rounded-4 bg-white"
              style={{
                border: "1px solid #E2E8F0",
                boxShadow: "0 12px 32px -8px rgba(15, 23, 42, 0.06)",
              }}
            >
              <div className="row g-0">
                {/* Left Image Panel */}
                <div className="col-lg-5 d-none d-lg-block position-relative">
                 <img
                        src="/Images/favicon.png"
                        alt="Pata Keja Logo"
                        width="110"
                        height="110"
                        className="rounded-3"
                        style={{ objectFit: "cover" }}
      
                  />
                  <div
                    className="position-absolute bottom-0 start-0 end-0 p-4 text-white"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(15, 23, 42, 0.85), transparent)",
                    }}
                  >
                    <span
                      className="d-inline-block rounded-pill px-3 py-1 mb-2 fw-medium"
                      style={{
                        backgroundColor: "rgba(5, 150, 105, 0.9)",
                        fontSize: "0.78rem",
                      }}
                    >
                      Verified Housing Network
                    </span>
                    <h5 className="fw-semibold mb-1">
                      Direct access to verified spaces.
                    </h5>
                    <p
                      className="small mb-0"
                      style={{ color: "rgba(255, 255, 255, 0.82)" }}
                    >
                      Connect directly with landlords, caretakers, and serious
                      house hunters across Kenya.
                    </p>
                  </div>
                </div>

                {/* Right Form Panel */}
                <div className="col-lg-7">
                  <div className="p-4 p-md-5">
                    {/* Mode Switcher Tabs */}
                    <div
                      className="d-inline-flex p-1 rounded-pill mb-4"
                      style={{
                        backgroundColor: "#F1F5F9",
                        border: "1px solid #E2E8F0",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setIsLogin(false)}
                        className="btn btn-sm rounded-pill px-3 py-1 fw-medium"
                        style={{
                          backgroundColor: !isLogin ? "#FFFFFF" : "transparent",
                          color: !isLogin ? "#0F172A" : "#64748B",
                          boxShadow: !isLogin
                            ? "0 1px 3px rgba(0,0,0,0.08)"
                            : "none",
                        }}
                      >
                        Create Account
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsLogin(true)}
                        className="btn btn-sm rounded-pill px-3 py-1 fw-medium"
                        style={{
                          backgroundColor: isLogin ? "#FFFFFF" : "transparent",
                          color: isLogin ? "#0F172A" : "#64748B",
                          boxShadow: isLogin
                            ? "0 1px 3px rgba(0,0,0,0.08)"
                            : "none",
                        }}
                      >
                        Sign In
                      </button>
                    </div>

                    <h2
                      className="fw-bold mb-1"
                      style={{
                        color: "#0F172A",
                        fontSize: "1.75rem",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {isLogin
                        ? "Welcome back to Pata Keja"
                        : "Create your Pata Keja account"}
                    </h2>
                    <p
                      className="mb-4 small"
                      style={{ color: "#64748B", fontSize: "0.95rem" }}
                    >
                      {isLogin
                        ? "Sign in to manage your saved homes, viewings, or property listings."
                        : "Join as a house hunter or property owner—no middlemen, no viewing fees."}
                    </p>

                    <form onSubmit={handleSubmit}>
                      {!isLogin && (
                        <>
                          {/* Role Selection */}
                          <div className="mb-3">
                            <label
                              className="form-label fw-medium small d-block"
                              style={{ color: "#334155" }}
                            >
                              I am joining as a:
                            </label>
                            <div className="row g-2">
                              <div className="col-6">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setFormData((p) => ({
                                      ...p,
                                      role: "tenant",
                                    }))
                                  }
                                  className="btn w-100 py-2 fw-medium small"
                                  style={{
                                    borderRadius: "10px",
                                    backgroundColor:
                                      formData.role === "tenant"
                                        ? "#ECFDF5"
                                        : "#F8FAFC",
                                    color:
                                      formData.role === "tenant"
                                        ? "#059669"
                                        : "#475569",
                                    border:
                                      formData.role === "tenant"
                                        ? "1.5px solid #059669"
                                        : "1px solid #CBD5E1",
                                  }}
                                >
                                  House Hunter / Tenant
                                </button>
                              </div>
                              <div className="col-6">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setFormData((p) => ({
                                      ...p,
                                      role: "landlord",
                                    }))
                                  }
                                  className="btn w-100 py-2 fw-medium small"
                                  style={{
                                    borderRadius: "10px",
                                    backgroundColor:
                                      formData.role === "landlord"
                                        ? "#ECFDF5"
                                        : "#F8FAFC",
                                    color:
                                      formData.role === "landlord"
                                        ? "#059669"
                                        : "#475569",
                                    border:
                                      formData.role === "landlord"
                                        ? "1.5px solid #059669"
                                        : "1px solid #CBD5E1",
                                  }}
                                >
                                  Landlord / Caretaker
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* First & Last Name */}
                          <div className="row g-3 mb-3">
                            <div className="col-md-6">
                              <label
                                htmlFor="firstName"
                                className="form-label fw-medium small"
                                style={{ color: "#334155" }}
                              >
                                First Name
                              </label>
                              <input
                                type="text"
                                id="firstName"
                                name="firstName"
                                className="form-control"
                                placeholder="e.g. Brian"
                                value={formData.firstName}
                                onChange={handleChange}
                                style={inputStyle}
                                required
                              />
                            </div>
                            <div className="col-md-6">
                              <label
                                htmlFor="lastName"
                                className="form-label fw-medium small"
                                style={{ color: "#334155" }}
                              >
                                Last Name
                              </label>
                              <input
                                type="text"
                                id="lastName"
                                name="lastName"
                                className="form-control"
                                placeholder="e.g. Kamau"
                                value={formData.lastName}
                                onChange={handleChange}
                                style={inputStyle}
                                required
                              />
                            </div>
                          </div>

                          {/* M-Pesa / Contact Phone */}
                          <div className="mb-3">
                            <label
                              htmlFor="phone"
                              className="form-label fw-medium small"
                              style={{ color: "#334155" }}
                            >
                              Phone Number (M-Pesa / WhatsApp)
                            </label>
                            <input
                              type="tel"
                              id="phone"
                              name="phone"
                              className="form-control"
                              placeholder="e.g. 0712 345 678"
                              value={formData.phone}
                              onChange={handleChange}
                              style={inputStyle}
                              required
                            />
                          </div>
                        </>
                      )}

                      {/* Email */}
                      <div className="mb-3">
                        <label
                          htmlFor="email"
                          className="form-label fw-medium small"
                          style={{ color: "#334155" }}
                        >
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          className="form-control"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          style={inputStyle}
                          required
                        />
                      </div>

                      {/* Password */}
                      <div className="mb-4">
                        <label
                          htmlFor="password"
                          className="form-label fw-medium small"
                          style={{ color: "#334155" }}
                        >
                          Password
                        </label>
                        <input
                          type="password"
                          id="password"
                          name="password"
                          className="form-control"
                          placeholder="••••••••"
                          value={formData.password}
                          onChange={handleChange}
                          style={inputStyle}
                          required
                        />
                      </div>

                      {/* Actions */}
                      <div className="d-flex gap-2 pt-2">
                        {!isLogin && (
                          <button
                            type="button"
                            onClick={handleReset}
                            className="btn fw-medium px-4"
                            style={{
                              backgroundColor: "#F8FAFC",
                              color: "#475569",
                              border: "1px solid #CBD5E1",
                              borderRadius: "10px",
                              padding: "0.7rem",
                            }}
                          >
                            Reset
                          </button>
                        )}
                        <button
                          type="submit"
                          disabled={loading}
                          className="btn fw-medium text-white flex-grow-1"
                          style={{
                            backgroundColor: "#059669",
                            border: "none",
                            borderRadius: "10px",
                            padding: "0.7rem",
                          }}
                        >
                          {loading
                            ? "Please wait..."
                            : isLogin
                              ? "Sign In"
                              : "Create Account"}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Register;

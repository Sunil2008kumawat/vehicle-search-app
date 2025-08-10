import React, { useState, useEffect } from "react";

interface ZipSearchProps {
  onSearch: (zip: string) => void;
  forceOpen?: boolean;
}

const ZipSearch: React.FC<ZipSearchProps> = ({ onSearch, forceOpen }) => {
  const [zip, setZip] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (forceOpen) setShowModal(true);
  }, [forceOpen]);

  useEffect(() => {
  if (showModal) {
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.width = "100%";
  } else {
    document.body.style.overflow = "";
    document.body.style.position = "";
    document.body.style.width = "";
  }
}, [showModal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{5}$/.test(zip.trim())) {
      setError("Please enter a valid 5-digit ZIP code.");
      return;
    }
    setError("");
    onSearch(zip);
    localStorage.setItem("user_zip", zip);
    setShowModal(false);
    setZip("");
  };



  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        style={{
          padding: "0.5rem 1rem",
          margin: "1rem",
          fontSize: "16px",
          borderRadius: "24px",
          border: "1px solid #6c38cc",
          background: "#fff",
          color: "#6c38cc",
          cursor: "pointer",
        }}
      >
        Enter ZIP Code
      </button>

      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
          className="zipModal"
            style={{
              backgroundColor: "#fff",
              padding: "2rem",
              borderRadius: "18px",
              width: "420px",
              boxShadow: "0 0 24px rgba(0,0,0,0.18)",
              position: "relative",
              maxWidth: "90vw",
            }}
          >
            <button
              onClick={() => setShowModal(false)}
              style={{
                position: "absolute",
                top: "18px",
                right: "18px",
                background: "none",
                border: "none",
                fontSize: "1.5rem",
                cursor: "pointer",
                color: "#888",
              }}
              aria-label="Close"
            >
              &times;
            </button>
            <h2 style={{ margin: "0 0 0.5rem 0" }}>Find Flexcars near you</h2>
            <p style={{ color: "#444", marginBottom: "1.5rem" }}>
              Enter your ZIP code to see accurate availability and delivery options in your area.
            </p>
            <form onSubmit={handleSubmit}>
              <div style={{ display: "flex", alignItems: "center", marginBottom: "1.5rem" }}>
                <input
                  type="text"
                  value={zip}
                   onChange={(e) => {
    setZip(e.target.value.replace(/\D/, ""));
    if (error) setError(""); // Clear error on input change
  }}
                  placeholder="Enter ZIP code"
                  maxLength={5}
                  style={{
                    flex: 1,
                    padding: "0.75rem 1rem",
                    border: "2px solid #6c38cc",
                    borderRadius: "12px",
                    fontSize: "1.1rem",
                    outline: "none",
                  }}
                />

              </div>
              {error && (
                <div style={{ color: "#b00020", marginBottom: "0.5rem", fontWeight: 500 }}>
                  {error}
                </div>
              )}
              <button
                type="submit"
                data-testid="update-zip"
                disabled={zip.trim().length !== 5}
                style={{
                  width: "100%",
                  padding: "1rem",
                  borderRadius: "12px",
                  border: "none",
                  background: zip.trim().length === 5 ? "#6c38cc" : "#eee",
                  color: zip.trim().length === 5 ? "#fff" : "#aaa",
                  fontWeight: 600,
                  fontSize: "1.1rem",
                  cursor: zip.trim().length === 5 ? "pointer" : "not-allowed",
                  marginBottom: "0.5rem",
                }}
              >
                Update
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ZipSearch;
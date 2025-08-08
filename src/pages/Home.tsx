import React, { useState, useEffect } from 'react';
import { vehicles as allVehicles } from '../data/vehicles';
import ZipSearch from '../components/ZipSearch';
import VehicleCard from '../components/VehicleCard';

const getUnique = (arr: any[], key: string) => Array.from(new Set(arr.map(item => item[key])));

const Home: React.FC = () => {
  const [filteredVehicles, setFilteredVehicles] = useState(allVehicles);
  const [zipActive, setZipActive] = useState(false);
  const [forceOpen, setForceOpen] = useState(false);

  // Filter states
  const [make, setMake] = useState('');
  const [color, setColor] = useState('');
  const [sort, setSort] = useState('');

  useEffect(() => {
    const savedZip = localStorage.getItem("user_zip");
    if (savedZip && savedZip.length === 5) {
      handleZipSearch(savedZip);
      setForceOpen(false);
    } else {
      setForceOpen(true);
    }
    // eslint-disable-next-line
  }, []);

  const handleZipSearch = (zip: string) => {
    let filtered = allVehicles.filter(vehicle => vehicle.zipcode === zip);
    setFilteredVehicles(filtered);
    setZipActive(true);
    setForceOpen(false);
    setMake('');
    setColor('');
    setSort('');
  };

  const handleReset = () => {
    setFilteredVehicles(allVehicles);
    setZipActive(false);
    localStorage.removeItem("user_zip");
    setForceOpen(true);
    setMake('');
    setColor('');
    setSort('');
  };

  // Filtering
  const filtered = filteredVehicles
    .filter(v => (make ? v.make === make : true))
    .filter(v => (color ? v.color === color : true));

  // Sorting
  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'price') return a.price - b.price;
    if (sort === 'year') return b.year - a.year;
    if (sort === 'mileage') return a.mileage - b.mileage;
    return 0;
  });

  // Unique filter options
  const makes = getUnique(filteredVehicles, 'make');
  const colors = getUnique(filteredVehicles, 'color');

  return (
    <div className="max-w-4xl mx-auto"  style={{
      maxWidth: 1200,
      width: "100%",
      margin: "0 auto",
      padding: "1rem",
      background: "#faf9fa",
      minHeight: "100vh",
    }}>
      <ZipSearch onSearch={handleZipSearch} forceOpen={forceOpen} />
      {zipActive && (
        <button
          onClick={handleReset}
          style={{
            margin: "1rem 0",
            padding: "0.5rem 1.5rem",
            borderRadius: "24px",
            border: "1px solid #6c38cc",
            background: "#fff",
            color: "#6c38cc",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Reset
        </button>
      )}

      {/* Filter and Sort UI */}
     <div
  style={{
    display: "flex",
    flexWrap: "wrap",
    gap: "1rem",
    margin: "2rem 0 2rem 0",
    alignItems: "center",
    justifyContent: "flex-start",
    background: "#fff",
    borderRadius: "16px",
    boxShadow: "0 2px 12px rgba(162,128,137,0.08)",
    padding: "1rem 1.5rem",
    border: "1px solid #ececec",
  }}
>
  <label style={{ fontWeight: 600, color: "#A28089" }}>
    Make
    <select
      value={make}
      id="make-select"
      onChange={e => setMake(e.target.value)}
      style={{
        marginLeft: 8,
        minWidth: 120,
        border: "1.5px solid #A28089",
        borderRadius: 8,
        padding: "0.5rem",
        fontSize: 15,
        color: "#333",
        background: "#f7f7f7",
        outline: "none",
      }}
    >
      <option value="">All Makes</option>
      {makes.map(m => <option key={m} value={m}>{m}</option>)}
    </select>
  </label>
  <label style={{ fontWeight: 600, color: "#A28089" }}>
    Color
    <select
      value={color}
      onChange={e => setColor(e.target.value)}
      style={{
        marginLeft: 8,
        minWidth: 120,
        border: "1.5px solid #A28089",
        borderRadius: 8,
        padding: "0.5rem",
        fontSize: 15,
        color: "#333",
        background: "#f7f7f7",
        outline: "none",
      }}
    >
      <option value="">All Colors</option>
      {colors.map(c => <option key={c} value={c}>{c}</option>)}
    </select>
  </label>
  <label style={{ fontWeight: 600, color: "#A28089" }}>
    Sort
    <select
      value={sort}
      onChange={e => setSort(e.target.value)}
      style={{
        marginLeft: 8,
        minWidth: 140,
        border: "1.5px solid #A28089",
        borderRadius: 8,
        padding: "0.5rem",
        fontSize: 15,
        color: "#333",
        background: "#f7f7f7",
        outline: "none",
      }}
    >
      <option value="">Sort By</option>
      <option value="price">Price (Low to High)</option>
      <option value="year">Year (New to Old)</option>
      <option value="mileage">Mileage (Low to High)</option>
    </select>
  </label>
</div>

      <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "2rem",
    width: "100%",
    margin: "0 auto",
    alignItems: "stretch",
  }}
>
  {sorted.length !== 0 ? sorted.map((vehicle) => (
    <VehicleCard key={vehicle.id} vehicle={vehicle} />
  )) :  <p data-testid="no-results" style={{ gridColumn: "1/-1", textAlign: "center", color: "#A28089", fontWeight: 600, fontSize: 20 }}>No vehicles found for your search</p>}
</div>
    </div>
  );
};

export default Home;
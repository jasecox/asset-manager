import { useState, useEffect } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import "./App.css";

import Dashboard from "./pages/Dashboard";
import AddAsset from "./pages/AddAsset";
import AssetDetail from "./pages/AssetDetail";
import Login from "./pages/Login";
import ScanAsset from "./pages/ScanAsset";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const [assets, setAssets] = useState(() => {
    const savedAssets = localStorage.getItem("assets");
    return savedAssets ? JSON.parse(savedAssets) : [];
  });

  useEffect(() => {
    localStorage.setItem("assets", JSON.stringify(assets));
  }, [assets]);

  const addAsset = (newAsset) => {
    setAssets([...assets, { ...newAsset, id: Date.now() }]);
  };

  const updateAsset = (updatedAsset) => {
    setAssets(
      assets.map((asset) =>
        asset.id === updatedAsset.id ? updatedAsset : asset
      )
    );
  };

  const deleteAsset = (assetId) => {
    setAssets(assets.filter((asset) => asset.id !== assetId));
  };

  return (
    <div className={darkMode ? "app-container dark" : "app-container light"}>
      <div className="header">
        <h1>Asset Manager</h1>
        <p>NFC Asset Tracking System</p>

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        {isLoggedIn && (
          <nav className="nav">
            <Link to="/">Dashboard</Link>
            <Link to="/add">Add Asset</Link>
            <Link to="/scan">Scan Asset</Link>
            <button onClick={() => setIsLoggedIn(false)}>Logout</button>
          </nav>
        )}
      </div>

      <Routes>
        <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />

        <Route
          path="/"
          element={
            isLoggedIn ? <Dashboard assets={assets} /> : <Navigate to="/login" />
          }
        />

        <Route
          path="/add"
          element={
            isLoggedIn ? <AddAsset addAsset={addAsset} /> : <Navigate to="/login" />
          }
        />

        <Route
          path="/asset/:id"
          element={
            isLoggedIn ? (
              <AssetDetail
                assets={assets}
                updateAsset={updateAsset}
                deleteAsset={deleteAsset}
              />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route
          path="/scan"
          element={
            isLoggedIn ? <ScanAsset assets={assets} /> : <Navigate to="/login" />
          }
        />
      </Routes>
    </div>
  );
}

export default App;
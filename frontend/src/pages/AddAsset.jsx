import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function AddAsset({ addAsset }) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [asset, setAsset] = useState({
    tagId: searchParams.get("tagId") || "",
    brand: "",
    model: "",
    serialNumber: "",
    cost: "",
    purchaseDate: "",
    assignedUser: "",
    location: "",
    status: "In Use",
    condition: "Good",
    notes: "",
  });

  const handleChange = (e) => {
    setAsset({
      ...asset,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addAsset(asset);
    alert("Asset Saved!");
    navigate("/");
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
    <div>
      <h2>Add Asset</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Tag ID</label>
          <br />
          <input name="tagId" value={asset.tagId} onChange={handleChange} />
        </div>

        <br />

        <div>
          <label>Brand</label>
          <br />
          <input name="brand" value={asset.brand} onChange={handleChange} />
        </div>

        <br />

        <div>
          <label>Model</label>
          <br />
          <input name="model" value={asset.model} onChange={handleChange} />
        </div>

        <br />

        <div>
          <label>Serial Number</label>
          <br />
          <input
            name="serialNumber"
            value={asset.serialNumber}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Cost</label>
          <br />
          <input name="cost" value={asset.cost} onChange={handleChange} />
        </div>

        <br />

        <div>
          <label>Purchase Date</label>
          <br />
          <input
            type="date"
            name="purchaseDate"
            value={asset.purchaseDate}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Assigned User</label>
          <br />
          <input
            name="assignedUser"
            value={asset.assignedUser}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Location</label>
          <br />
          <input
            name="location"
            value={asset.location}
            onChange={handleChange}
          />
        </div>

        <br />

        <div>
          <label>Status</label>
          <br />
          <select name="status" value={asset.status} onChange={handleChange}>
            <option>In Use</option>
            <option>Available</option>
            <option>Repair</option>
            <option>Retired</option>
            <option>Missing</option>
          </select>
        </div>

        <br />

        <div>
          <label>Condition</label>
          <br />
          <select
            name="condition"
            value={asset.condition}
            onChange={handleChange}
          >
            <option>New</option>
            <option>Good</option>
            <option>Fair</option>
            <option>Poor</option>
            <option>Broken</option>
          </select>
        </div>

        <br />

        <div>
          <label>Notes</label>
          <br />
          <textarea
            name="notes"
            value={asset.notes}
            onChange={handleChange}
            rows="4"
            cols="40"
          />
        </div>

        <br />

        <button type="submit">Save Asset</button>
      </form>
    </div>
  );
}

export default AddAsset;
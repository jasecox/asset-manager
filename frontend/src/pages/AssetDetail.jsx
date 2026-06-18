import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";

function AssetDetail({ assets, updateAsset, deleteAsset }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const asset = assets.find((item) => item.id === Number(id));

  const [isEditing, setIsEditing] = useState(false);
  const [pin, setPin] = useState("");
  const [editedAsset, setEditedAsset] = useState(asset);

  const ADMIN_PIN = "1234";

  if (!asset) {
    return (
      <div>
        <h2>Asset Not Found</h2>
        <Link to="/">Back to Dashboard</Link>
      </div>
    );
  }

  const verifyPin = () => {
    if (pin === ADMIN_PIN) {
      setIsEditing(true);
      setEditedAsset(asset);
      setPin("");
    } else {
      alert("Incorrect PIN");
    }
  };

  const handleChange = (e) => {
    setEditedAsset({
      ...editedAsset,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    updateAsset(editedAsset);
    setIsEditing(false);
    alert("Asset updated!");
  };

  const handleDelete = () => {
    if (pin !== ADMIN_PIN) {
      alert("Enter the correct PIN before deleting.");
      return;
    }

    const confirmed = confirm("Are you sure you want to delete this asset?");

    if (confirmed) {
      deleteAsset(asset.id);
      navigate("/");
    }
  };

  return (
    <div>
      <h2>Asset Detail</h2>

      {!isEditing ? (
        <>
          <p><strong>Tag ID:</strong> {asset.tagId}</p>
          <p><strong>Brand:</strong> {asset.brand}</p>
          <p><strong>Model:</strong> {asset.model}</p>
          <p><strong>Serial Number:</strong> {asset.serialNumber}</p>
          <p><strong>Cost:</strong> ${asset.cost}</p>
          <p><strong>Assigned User:</strong> {asset.assignedUser}</p>
          <p><strong>Location:</strong> {asset.location}</p>
          <p><strong>Status:</strong> {asset.status}</p>

          <hr />

          <h3>Admin Actions</h3>

          <input
            type="password"
            placeholder="Enter PIN"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
          />

          <button onClick={verifyPin}>Unlock Edit</button>
          <button onClick={handleDelete} style={{ marginLeft: "10px" }}>
            Delete Asset
          </button>

          <br />
          <br />

          <Link to="/">Back to Dashboard</Link>
        </>
      ) : (
        <>
          <div>
            <label>Tag ID</label>
            <br />
            <input name="tagId" value={editedAsset.tagId} onChange={handleChange} />
          </div>

          <br />

          <div>
            <label>Brand</label>
            <br />
            <input name="brand" value={editedAsset.brand} onChange={handleChange} />
          </div>

          <br />

          <div>
            <label>Model</label>
            <br />
            <input name="model" value={editedAsset.model} onChange={handleChange} />
          </div>

          <br />

          <div>
            <label>Serial Number</label>
            <br />
            <input
              name="serialNumber"
              value={editedAsset.serialNumber}
              onChange={handleChange}
            />
          </div>

          <br />

          <div>
            <label>Cost</label>
            <br />
            <input name="cost" value={editedAsset.cost} onChange={handleChange} />
          </div>

          <br />

          <div>
            <label>Assigned User</label>
            <br />
            <input
              name="assignedUser"
              value={editedAsset.assignedUser}
              onChange={handleChange}
            />
          </div>

          <br />

          <div>
            <label>Location</label>
            <br />
            <input
              name="location"
              value={editedAsset.location}
              onChange={handleChange}
            />
          </div>

          <br />

          <div>
            <label>Status</label>
            <br />
            <select name="status" value={editedAsset.status} onChange={handleChange}>
              <option>In Use</option>
              <option>Available</option>
              <option>Repair</option>
              <option>Retired</option>
              <option>Missing</option>
            </select>
          </div>

          <br />

          <button onClick={handleSave}>Save Changes</button>
          <button onClick={() => setIsEditing(false)} style={{ marginLeft: "10px" }}>
            Cancel
          </button>
        </>
      )}
    </div>
  );
}

export default AssetDetail;
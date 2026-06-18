import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ScanAsset({ assets }) {
  const [tagId, setTagId] = useState("");
  const navigate = useNavigate();

  const handleScan = (e) => {
    e.preventDefault();

    const existingAsset = assets.find(
      (asset) => asset.tagId.toLowerCase() === tagId.toLowerCase()
    );

    if (existingAsset) {
      navigate(`/asset/${existingAsset.id}`);
    } else {
      navigate(`/add?tagId=${tagId}`);
    }
  };

  return (
    <div>
      <h2>Scan Asset</h2>
      <p>Enter a tag ID to simulate scanning an NFC tag.</p>

      <form onSubmit={handleScan}>
        <input
          type="text"
          placeholder="Example: TAG-0001"
          value={tagId}
          onChange={(e) => setTagId(e.target.value)}
        />

        <button type="submit">Scan</button>
      </form>
    </div>
  );
}

export default ScanAsset;
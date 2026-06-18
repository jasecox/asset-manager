import { Link } from "react-router-dom";

function Dashboard({ assets }) {
  return (
    <div>
      <h2>Asset Dashboard</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Tag ID</th>
            <th>Brand</th>
            <th>Model</th>
            <th>User</th>
            <th>Status</th>
            <th>View</th>
          </tr>
        </thead>

        <tbody>
          {assets.map((asset) => (
            <tr key={asset.id}>
              <td>{asset.tagId}</td>
              <td>{asset.brand}</td>
              <td>{asset.model}</td>
              <td>{asset.assignedUser}</td>
              <td>{asset.status}</td>
              <td>
                <Link to={`/asset/${asset.id}`}>Open</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
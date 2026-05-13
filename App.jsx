export default function VehicleLookupApp() { const [vehicleNumber, setVehicleNumber] = React.useState(""); const [loading, setLoading] = React.useState(false); const [error, setError] = React.useState(""); const [data, setData] = React.useState(null);

const fetchVehicleData = async () => { if (!vehicleNumber.trim()) { setError("Please enter a vehicle number"); return; }

setLoading(true);
setError("");
setData(null);

try {
  const response = await fetch(
    `https://admin.gbssystems.com/public/storage/customer/28/vehicle/index.php?vehicle=${vehicleNumber}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch vehicle data");
  }

  const result = await response.json();
  setData(result);
} catch (err) {
  setError(err.message || "Something went wrong");
} finally {
  setLoading(false);
}

};

const renderSection = (title, sectionData) => { if (!sectionData || typeof sectionData !== "object") return null;

return (
  <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-6 shadow-2xl">
    <h2 className="text-2xl font-bold mb-5 text-white tracking-wide">
      {title}
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {Object.entries(sectionData).map(([key, value]) => (
        <div
          key={key}
          className="bg-white/5 border border-white/10 rounded-2xl p-4"
        >
          <p className="text-sm uppercase tracking-wider text-gray-300 mb-1">
            {key.replace(/_/g, " ")}
          </p>
          <p className="text-lg font-semibold text-white break-words">
            {String(value || "-")}
          </p>
        </div>
      ))}
    </div>
  </div>
);

};

return ( <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-950 text-white p-6"> <div className="max-w-6xl mx-auto"> <div className="text-center mb-10 pt-10"> <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text"> Vehicle Information Lookup </h1> <p className="text-gray-300 text-lg"> Search and view owner, vehicle, and insurance information instantly. </p> </div>

<div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-6 shadow-2xl mb-10">
      <div className="flex flex-col md:flex-row gap-4">
        <input
          type="text"
          value={vehicleNumber}
          onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
          placeholder="Enter Vehicle Number"
          className="flex-1 bg-black/30 border border-white/20 rounded-2xl px-5 py-4 text-lg outline-none focus:ring-2 focus:ring-cyan-400"
        />

        <button
          onClick={fetchVehicleData}
          disabled={loading}
          className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition-all duration-300 px-8 py-4 rounded-2xl font-bold text-lg shadow-lg"
        >
          {loading ? "Fetching..." : "Search"}
        </button>
      </div>

      {error && (
        <div className="mt-5 bg-red-500/20 border border-red-500 rounded-2xl p-4 text-red-200">
          {error}
        </div>
      )}
    </div>

    {data && (
      <div className="space-y-8">
        {renderSection(
          "Owner Details",
          data.owner_details || data.owner || data.ownerDetails
        )}

        {renderSection(
          "Vehicle Details",
          data.vehicle_details || data.vehicle || data.vehicleDetails
        )}

        {renderSection(
          "Insurance Details",
          data.insurance_details || data.insurance || data.insuranceDetails
        )}

        {!data.owner_details &&
          !data.vehicle_details &&
          !data.insurance_details && (
            <div className="bg-white/10 border border-white/20 rounded-3xl p-6">
              <h2 className="text-2xl font-bold mb-5">
                Complete API Response
              </h2>

              <pre className="overflow-auto text-sm bg-black/30 p-5 rounded-2xl border border-white/10">
                {JSON.stringify(data, null, 2)}
              </pre>
            </div>
          )}
      </div>
    )}
  </div>
</div>

); }

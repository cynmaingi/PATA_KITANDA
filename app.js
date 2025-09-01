const hospitals = [
  {
    hospital: "Mbagathi Hospital",
    county: "Nairobi",
    bed_type: "Maternity",
    available_beds: 5,
    sha_status: "✅ Verified",
    contact: "0722123456",
    last_updated: "2025-09-01T20:00:00Z"
  },
  {
    hospital: "Kenyatta National Hospital",
    county: "Nairobi",
    bed_type: "ICU",
    available_beds: 0,
    sha_status: "⚠️ Unverified",
    contact: "020-2726300",
    last_updated: "2025-09-01T18:00:00Z"
  }
];

const resultsDiv = document.getElementById("results");
const searchInput = document.getElementById("searchInput");

function renderHospitals(data) {
  resultsDiv.innerHTML = "";
  data.forEach(h => {
    const card = document.createElement("div");
    card.className = "bg-white p-4 rounded-lg shadow hover:shadow-md transition";
    card.innerHTML = `
      <h2 class="text-xl font-semibold mb-1">${h.hospital}</h2>
      <p class="text-sm text-gray-600 mb-2">${h.county}</p>
      <div class="flex items-center justify-between mb-2">
        <span class="text-sm"><strong>🛏️ ${h.bed_type}</strong></span>
        <span class="text-sm ${h.available_beds > 0 ? 'text-green-600' : 'text-red-500'}">
          ${h.available_beds} beds available
        </span>
      </div>
      <p class="text-sm mb-1"><strong>SHA Status:</strong> ${h.sha_status}</p>
      <p class="text-sm"><strong>📞 Contact:</strong> ${h.contact}</p>
      <p class="text-xs text-gray-400 mt-2">Last updated: ${new Date(h.last_updated).toLocaleString()}</p>
    `;
    resultsDiv.appendChild(card);
  });
}

searchInput.addEventListener("input", () => {
  const query = searchInput.value.toLowerCase();
  const filtered = hospitals.filter(h =>
    h.hospital.toLowerCase().includes(query) ||
    h.county.toLowerCase().includes(query)
  );
  renderHospitals(filtered);
});

renderHospitals(hospitals);

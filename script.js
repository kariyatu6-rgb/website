const PROPERTIES = [
  {
    id: 1,
    title: "The Aurelia Sky Villa",
    category: "Villa",
    status: "For Sale",
    city: "Gurugram",
    price: "₹4.85 Cr",
    beds: "4 BHK",
    baths: "5 Bath",
    area: "3,650 sq.ft",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
    description: "Private terrace pool, Italian marble flooring, modular smart kitchen, and 24/7 gated clubhouse access."
  },
  {
    id: 2,
    title: "Subadiya Heights Luxury Suite",
    category: "Apartment",
    status: "For Sale",
    city: "Noida",
    price: "₹1.65 Cr",
    beds: "3 BHK",
    baths: "3 Bath",
    area: "1,920 sq.ft",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=80",
    description: "Park-facing corner apartment with double-height lobby, EV charging bay, and infinity rooftop deck."
  },
  {
    id: 3,
    title: "Crestline Corporate Plaza",
    category: "Commercial",
    status: "For Lease",
    city: "Mumbai",
    price: "₹2.40 Lac/mo",
    beds: "Office Space",
    baths: "4 Washrooms",
    area: "4,200 sq.ft",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    description: "Grade-A glass facade commercial floor plate ideal for IT firms, fintech headquarters, and flagship showrooms."
  },
  {
    id: 4,
    title: "Emerald Meadow Residential Plot",
    category: "Plot",
    status: "For Sale",
    city: "Jaipur",
    price: "₹88 Lac",
    beds: "Freehold",
    baths: "Corner Plot",
    area: "2,700 sq.ft",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
    description: "RERA-approved gated township plot on 60-ft wide avenue road with underground utilities and landscaped parks."
  },
  {
    id: 5,
    title: "Oakridge Independent Duplex",
    category: "Villa",
    status: "For Sale",
    city: "Bengaluru",
    price: "₹3.10 Cr",
    beds: "4 BHK",
    baths: "4 Bath",
    area: "2,980 sq.ft",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
    description: "Architect-designed duplex villa featuring landscaped courtyard, solar power backup, and home theater room."
  },
  {
    id: 6,
    title: "Skyline Studio & Executive Flat",
    category: "Apartment",
    status: "For Rent",
    city: "Pune",
    price: "₹55,000/mo",
    beds: "2 BHK",
    baths: "2 Bath",
    area: "1,280 sq.ft",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    description: "Fully furnished smart apartment 5 minutes from IT Park with concierge service, gym, and co-working lounge."
  }
];

// Mobile Menu Toggle
const menuBtn = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// Render Property Cards
function renderProperties(list, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:30px; color:#64748b;">No properties matched your search filter. Try resetting filters.</p>`;
    return;
  }

  container.innerHTML = list.map(item => `
    <div class="property-card">
      <div class="property-img">
        <span class="tag ${item.status === 'For Sale' ? 'sale' : ''}">${item.status}</span>
        <span class="price-badge">${item.price}</span>
        <img src="${item.image}" alt="${item.title}" loading="lazy">
      </div>
      <div class="property-body">
        <div class="property-location">📍 ${item.city} • ${item.category}</div>
        <h3 class="property-title">${item.title}</h3>
        <div class="property-meta">
          <span>🛏 ${item.beds}</span>
          <span>🚿 ${item.baths}</span>
          <span>📐 ${item.area}</span>
        </div>
        <div style="display:flex; gap:10px;">
          <button class="btn btn-dark" style="flex:1;" onclick="openPropertyModal(${item.id})">View Details</button>
          <a href="contact.html?property=${encodeURIComponent(item.title)}" class="btn btn-primary">Book Visit</a>
        </div>
      </div>
    </div>
  `).join("");
}

// Property Modal
function openPropertyModal(id) {
  const prop = PROPERTIES.find(p => p.id === id);
  const modal = document.getElementById("propertyModal");
  const modalBody = document.getElementById("modalBody");
  if (!prop || !modal || !modalBody) return;

  modalBody.innerHTML = `
    <img src="${prop.image}" alt="${prop.title}" style="width:100%; height:220px; object-fit:cover; border-radius:10px; margin-bottom:16px;">
    <span style="color:#d97706; font-weight:700; font-size:0.85rem;">${prop.status} • ${prop.city}</span>
    <h2 style="margin:6px 0 10px; color:#0f172a;">${prop.title}</h2>
    <p style="font-size:1.25rem; font-weight:800; color:#0f172a; margin-bottom:12px;">Price: ${prop.price}</p>
    <p style="color:#475569; margin-bottom:16px;">${prop.description}</p>
    <div style="background:#f1f5f9; padding:12px; border-radius:8px; margin-bottom:18px; font-size:0.9rem;">
      <strong>Specs:</strong> ${prop.beds} | ${prop.baths} | Area: ${prop.area}
    </div>
    <a href="contact.html?property=${encodeURIComponent(prop.title)}" class="btn btn-primary" style="width:100%; text-align:center;">Schedule Site Visit</a>
  `;
  modal.classList.add("open");
}

function closeModal() {
  const modal = document.getElementById("propertyModal");
  if (modal) modal.classList.remove("open");
}

// Home Featured Properties (Top 3)
renderProperties(PROPERTIES.slice(0, 3), "featuredGrid");

// All Properties Page + Filters
const allGrid = document.getElementById("allPropertiesGrid");
if (allGrid) {
  const urlParams = new URLSearchParams(window.location.search);
  const initialCity = urlParams.get("city") || "";
  const initialCat = urlParams.get("category") || "";

  const searchInput = document.getElementById("filterSearch");
  const citySelect = document.getElementById("filterCity");
  const catSelect = document.getElementById("filterCategory");

  if (initialCity && citySelect) citySelect.value = initialCity;
  if (initialCat && catSelect) catSelect.value = initialCat;

  function applyFilters() {
    const q = (searchInput?.value || "").toLowerCase();
    const city = citySelect?.value || "";
    const cat = catSelect?.value || "";

    const filtered = PROPERTIES.filter(p => {
      const matchesText = p.title.toLowerCase().includes(q) || p.city.toLowerCase().includes(q);
      const matchesCity = !city || p.city === city;
      const matchesCat = !cat || p.category === cat;
      return matchesText && matchesCity && matchesCat;
    });
    renderProperties(filtered, "allPropertiesGrid");
  }

  searchInput?.addEventListener("input", applyFilters);
  citySelect?.addEventListener("change", applyFilters);
  catSelect?.addEventListener("change", applyFilters);
  applyFilters();
}

// Home Quick Search Redirect
const homeSearchForm = document.getElementById("homeSearchForm");
if (homeSearchForm) {
  homeSearchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const city = document.getElementById("homeCity").value;
    const category = document.getElementById("homeCategory").value;
    window.location.href = `properties.html?city=${encodeURIComponent(city)}&category=${encodeURIComponent(category)}`;
  });
}

// Live EMI Calculator
function calculateEMI() {
  const amount = parseFloat(document.getElementById("loanAmount")?.value) || 0;
  const rate = parseFloat(document.getElementById("interestRate")?.value) || 0;
  const years = parseFloat(document.getElementById("loanTenure")?.value) || 0;
  const display = document.getElementById("emiDisplay");
  if (!display) return;

  if (amount <= 0 || rate <= 0 || years <= 0) {
    display.textContent = "₹0 / mo";
    return;
  }

  const monthlyRate = rate / 12 / 100;
  const months = years * 12;
  const emi = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  display.textContent = "₹" + Math.round(emi).toLocaleString("en-IN") + " / mo";
}

["loanAmount", "interestRate", "loanTenure"].forEach(id => {
  document.getElementById(id)?.addEventListener("input", calculateEMI);
});
calculateEMI();

// Pre-fill Property Name on Contact Page
const propInput = document.getElementById("selectedProperty");
if (propInput) {
  const params = new URLSearchParams(window.location.search);
  const propName = params.get("property");
  if (propName) propInput.value = propName;
}

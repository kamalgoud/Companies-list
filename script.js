// Reset button functionality
document.getElementById("resetBtn").onclick = () => {
    // Remove only apply related keys
    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("applies_")) {
        localStorage.removeItem(key);
      }
    });
  
    alert("All apply counts reset!");
    
    location.reload(); // Reload so fresh values load as 0
  };
  
fetch("companies.json")
  .then((res) => res.json())
  .then((data) => {
    const container = document.getElementById("cards-container");
    const fallbackLogo = "https://via.placeholder.com/32?text=Logo";

    data.forEach((company, index) => {
      const card = document.createElement("div");
      card.className = "card";

      // Logo
      const logoUrl = company.domain
        ? `https://www.google.com/s2/favicons?domain=${company.domain}&sz=128`
        : fallbackLogo;

      const img = document.createElement("img");
      img.src = logoUrl;
      img.alt = `${company.name} logo`;
      img.onerror = () => (img.src = fallbackLogo);

      // Name
      const nameEl = document.createElement("h3");
      nameEl.textContent = company.name;
      nameEl.style.flex = "1";

      // Apply count tracking
      const appliesKey = `applies_${index}`;
      let appliesCount = localStorage.getItem(appliesKey) || 0;

      // Apply button
      const applyBtn = document.createElement("button");
      applyBtn.textContent = "Apply 🔗";
      applyBtn.onclick = () => {
        window.open(company.url, "_blank");
        appliesCount++;
        localStorage.setItem(appliesKey, appliesCount);
        appliesSpan.textContent = `${appliesCount} applies`;
      };

      // Apply count visual
      const appliesSpan = document.createElement("span");
      appliesSpan.className = "applies-count";
      appliesSpan.textContent = `${appliesCount} applies`;

      // Append order → Logo → Name → Button → Count
      card.appendChild(img);
      card.appendChild(nameEl);
      card.appendChild(applyBtn);
      card.appendChild(appliesSpan);

      container.appendChild(card);
    });
  });

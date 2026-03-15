const ROOMS = {
  living: {
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80",
    hotspots: [
      { x: "25%", y: "20%", name: "Track Light", detail: "Magnetic ceiling spotlight" },
      { x: "54%", y: "28%", name: "Pendant Light", detail: "Decorative dining pendant" },
      { x: "78%", y: "34%", name: "Wall Lamp", detail: "Ambient accent wall fixture" },
    ],
  },
  bathroom: {
    image:
      "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=1600&q=80",
    hotspots: [
      { x: "33%", y: "22%", name: "Mirror Light", detail: "Anti-glare vanity light" },
      { x: "66%", y: "15%", name: "Ceiling Panel", detail: "Moisture-resistant panel light" },
      { x: "58%", y: "62%", name: "Exhaust + Light Combo", detail: "Bathroom utility module" },
    ],
  },
  kitchen: {
    image:
      "https://images.unsplash.com/photo-1556911220-bda9f7f7597e?auto=format&fit=crop&w=1600&q=80",
    hotspots: [
      { x: "28%", y: "17%", name: "Linear Track", detail: "Kitchen task lighting" },
      { x: "51%", y: "31%", name: "Hanging Pendant", detail: "Island pendant fixture" },
      { x: "73%", y: "46%", name: "Under Cabinet Strip", detail: "LED strip profile" },
    ],
  },
  outdoor: {
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
    hotspots: [
      { x: "22%", y: "33%", name: "Garden Bollard", detail: "Pathway lighting" },
      { x: "49%", y: "24%", name: "Wall Washer", detail: "Facade uplight fixture" },
      { x: "78%", y: "58%", name: "Outdoor Sensor Light", detail: "Motion security light" },
    ],
  },
  office: {
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
    hotspots: [
      { x: "31%", y: "19%", name: "Panel Light", detail: "Low-glare office panel" },
      { x: "58%", y: "26%", name: "Linear Suspended", detail: "Task-focused workstation light" },
      { x: "82%", y: "41%", name: "Spotlight", detail: "Meeting zone directional light" },
    ],
  },
};

const imageEl = document.getElementById("room-image");
const hotspotLayer = document.getElementById("hotspot-layer");
const tabs = Array.from(document.querySelectorAll(".tab[data-room]"));

function renderRoom(roomKey) {
  const room = ROOMS[roomKey];
  if (!room) return;

  imageEl.src = room.image;
  imageEl.alt = `${roomKey} room experience`;
  hotspotLayer.innerHTML = "";

  room.hotspots.forEach((item) => {
    const btn = document.createElement("button");
    btn.className = "hotspot";
    btn.style.setProperty("--x", item.x);
    btn.style.setProperty("--y", item.y);
    btn.setAttribute("aria-label", item.name);

    const pop = document.createElement("span");
    pop.className = "popout";
    pop.innerHTML = `<b>${item.name}</b><span>${item.detail}</span>`;

    btn.appendChild(pop);
    hotspotLayer.appendChild(btn);
  });
}

function setActiveTab(activeKey) {
  tabs.forEach((tab) => {
    const isActive = tab.dataset.room === activeKey;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });
}

function initExperienceTabs() {
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const roomKey = tab.dataset.room;
      setActiveTab(roomKey);
      renderRoom(roomKey);
    });
  });

  setActiveTab("living");
  renderRoom("living");
}

document.addEventListener("DOMContentLoaded", initExperienceTabs);

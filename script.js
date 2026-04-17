/* ---------- Dugout Sports Street — Booking flow ---------- */

const WHATSAPP_NUMBER = "918608865811"; // Replace with real number

document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  // Set today's min date
  const dateInput = document.getElementById("date-input");
  const today = new Date().toISOString().split("T")[0];
  if (dateInput) {
    dateInput.value = today;
    dateInput.min = today;
  }

  const grid = document.getElementById("packages-grid");
  const formWrap = document.getElementById("booking-form-wrap");
  const tag = document.getElementById("selected-tag");
  const form = document.getElementById("booking-form");
  const closeBtn = document.getElementById("close-form");
  const backBtn = document.getElementById("back-btn");

  let selectedPlan = null;

  // 1. Choose a package -> hide grid, show form
  document.querySelectorAll(".choose-plan").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const plan = e.target.closest(".plan");
      selectedPlan = {
        name: plan.dataset.name,
        price: plan.dataset.price,
      };
      tag.textContent = `${selectedPlan.name} · ${selectedPlan.price}`;
      grid.classList.add("hidden");
      formWrap.classList.remove("hidden");
      formWrap.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // 2. Close / back -> show grid again
  const resetView = () => {
    formWrap.classList.add("hidden");
    grid.classList.remove("hidden");
    form.reset();
    if (dateInput) dateInput.value = today;
    selectedPlan = null;
    document.getElementById("pricing").scrollIntoView({ behavior: "smooth", block: "start" });
  };
  closeBtn.addEventListener("click", resetView);
  backBtn.addEventListener("click", resetView);

  // 3. Submit -> open WhatsApp with pre-filled message
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!selectedPlan) return;
    const data = new FormData(form);

    const lines = [
      `Hi Dugout Sports Street! 👋`,
      ``,
      `I'd like to book the *${selectedPlan.name}* package (${selectedPlan.price}).`,
      ``,
      `*Name:* ${data.get("name")}`,
      `*Phone:* ${data.get("phone")}`,
      `*Sport:* ${data.get("sport")}`,
      `*Preferred Date:* ${data.get("date")}`,
      `*Preferred Time:* ${data.get("time")}`,
    ];
    const notes = (data.get("notes") || "").toString().trim();
    if (notes) lines.push(`*Notes:* ${notes}`);
    lines.push("", "Please confirm availability. Thanks!");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank");
  });
});

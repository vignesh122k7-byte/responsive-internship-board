"use strict";

const grid = document.querySelector("#internship-grid");
const statusMessage = document.querySelector("#status-message");
const resultsCount = document.querySelector("#results-count");
const searchInput = document.querySelector("#search-input");
const domainFilter = document.querySelector("#domain-filter");
const locationFilter = document.querySelector("#location-filter");
const filterForm = document.querySelector("#filter-form");
const clearButton = document.querySelector("#clear-filters");

let internships = [];

document.querySelector("#current-year").textContent = new Date().getFullYear();
filterForm.addEventListener("submit", (event) => event.preventDefault());
searchInput.addEventListener("input", renderFilteredInternships);
domainFilter.addEventListener("change", renderFilteredInternships);
locationFilter.addEventListener("change", renderFilteredInternships);
clearButton.addEventListener("click", () => {
  searchInput.value = "";
  domainFilter.value = "";
  locationFilter.value = "";
  renderFilteredInternships();
  searchInput.focus();
});

function setStatus(message, state = "") {
  statusMessage.replaceChildren(document.createTextNode(message));
  statusMessage.className = `status-message is-visible${state ? ` ${state}` : ""}`;
}

function showLoading() {
  grid.replaceChildren();
  grid.setAttribute("aria-busy", "true");
  resultsCount.textContent = "";
  setStatus("Loading internships...");
}

function showError() {
  grid.replaceChildren();
  grid.setAttribute("aria-busy", "false");
  resultsCount.textContent = "";
  statusMessage.replaceChildren(
    document.createTextNode("We couldn't load internships. Check your connection or try again."),
    document.createTextNode(" "),
    Object.assign(document.createElement("button"), {
      type: "button",
      textContent: "Try again",
      onclick: loadInternships
    })
  );
  statusMessage.className = "status-message is-visible is-error";
}

async function loadInternships() {
  showLoading();
  try {
    const response = await fetch("./internships.json");
    if (!response.ok) {
      throw new Error(`Internship data request failed with status ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data) || data.some((internship) =>
      !internship || typeof internship.title !== "string" ||
      typeof internship.company !== "string" ||
      typeof internship.domain !== "string" ||
      typeof internship.location !== "string" ||
      typeof internship.duration !== "string" ||
      typeof internship.stipend !== "string" ||
      !Array.isArray(internship.skills)
    )) {
      throw new Error("Internship data has an invalid format");
    }

    internships = data;
    renderFilteredInternships();
  } catch (error) {
    console.error("Unable to load internships:", error);
    showError();
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function getCompanyInitial(company) {
  return escapeHtml(company.trim().charAt(0).toUpperCase() || "?");
}

function renderFilteredInternships() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const selectedDomain = domainFilter.value;
  const selectedLocation = locationFilter.value;
  const filtered = internships.filter((internship) => {
    const searchableText = [internship.title, internship.company, ...internship.skills]
      .join(" ")
      .toLocaleLowerCase();
    return searchableText.includes(query) &&
      (!selectedDomain || internship.domain === selectedDomain) &&
      (!selectedLocation || internship.location === selectedLocation);
  });

  grid.setAttribute("aria-busy", "false");
  resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "opportunity" : "opportunities"} found`;
  if (filtered.length === 0) {
    grid.replaceChildren();
    setStatus("No internships found. Try adjusting or clearing your filters.");
    return;
  }

  statusMessage.className = "status-message";
  statusMessage.replaceChildren();
  grid.innerHTML = filtered.map(createInternshipCard).join("");
}

function createInternshipCard(internship) {
  const skills = internship.skills.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("");
  return `
    <article class="internship-card">
      <div class="card-top">
        <div class="company-mark ${getMarkClass(internship.company)}" aria-hidden="true">${getCompanyInitial(internship.company)}</div>
        <div class="card-title-wrap">
          <h3 class="card-title">${escapeHtml(internship.title)}</h3>
          <p class="company-name">${escapeHtml(internship.company)}</p>
        </div>
      </div>
      <span class="domain-tag">${escapeHtml(internship.domain)}</span>
      <div class="card-details">
        <span class="card-detail"><span class="detail-icon" aria-hidden="true">⌖</span>${escapeHtml(internship.location)}</span>
        <span class="card-detail"><span class="detail-icon" aria-hidden="true">◷</span>${escapeHtml(internship.duration)}</span>
        <span class="card-detail"><span class="detail-icon" aria-hidden="true">₹</span>${escapeHtml(internship.stipend)}</span>
      </div>
      <p class="skills-label">Skills you'll use</p>
      <ul class="skills-list" aria-label="Required skills">${skills}</ul>
      <a class="apply-button" href="mailto:careers@${escapeHtml(internship.emailDomain)}?subject=${encodeURIComponent(`Application: ${internship.title}`)}" aria-label="Apply for ${escapeHtml(internship.title)} at ${escapeHtml(internship.company)}">
        Apply Now <span aria-hidden="true">↗</span>
      </a>
    </article>
  `;
}

function getMarkClass(company) {
  const colors = ["mark-blue", "mark-purple", "mark-teal", "mark-orange", "mark-pink", "mark-green"];
  const total = [...company].reduce((sum, character) => sum + character.charCodeAt(0), 0);
  return colors[total % colors.length];
}

loadInternships();

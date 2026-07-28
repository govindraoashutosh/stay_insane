/* ============================================================
   Resume Builder Guidance Website - Shared JavaScript
   Plain JS (no frameworks). Beginner-friendly & commented.
   ============================================================ */

/* ---------- 1. Run after the DOM is fully loaded ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initNavToggle();
  initActiveLink();
  initScrollTop();
  initContactForm();
  initResumeBuilder();
  initChecklist();
});

/* ---------- 2. Dark mode toggle ---------- */
function initTheme() {
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;

  // Load saved preference
  const saved = localStorage.getItem("theme");
  if (saved === "dark") document.documentElement.setAttribute("data-theme", "dark");

  toggle.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
      toggle.textContent = "🌙";
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
      toggle.textContent = "☀️";
    }
  });

  // Set correct icon on load
  if (document.documentElement.getAttribute("data-theme") === "dark") {
    toggle.textContent = "☀️";
  }
}

/* ---------- 3. Mobile navigation toggle ---------- */
function initNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;

  toggle.addEventListener("click", () => {
    links.classList.toggle("open");
  });
}

/* ---------- 4. Highlight the active nav link ---------- */
function initActiveLink() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === path) a.classList.add("active");
  });
}

/* ---------- 5. Scroll-to-top button ---------- */
function initScrollTop() {
  const btn = document.getElementById("scrollTop");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) btn.classList.add("show");
    else btn.classList.remove("show");
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- 6. Contact form validation ---------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const name = form.querySelector("#cName");
    const email = form.querySelector("#cEmail");
    const msg = form.querySelector("#cMessage");

    // Reset errors
    [name, email, msg].forEach(clearError);

    if (!name.value.trim()) { showError(name, "Please enter your name"); valid = false; }
    if (!isValidEmail(email.value)) { showError(email, "Enter a valid email"); valid = false; }
    if (!msg.value.trim()) { showError(msg, "Please enter a message"); valid = false; }

    if (valid) {
      const success = document.getElementById("formSuccess");
      if (success) {
        success.style.display = "block";
        success.textContent = "Thanks " + name.value + "! Your message has been received.";
      }
      form.reset();
      setTimeout(() => { if (success) success.style.display = "none"; }, 4000);
    }
  });
}

/* ---------- 7. Resume builder: live preview + validation + print ---------- */
function initResumeBuilder() {
  const form = document.getElementById("resumeForm");
  if (!form) return;

  const fields = ["rName", "rEmail", "rPhone", "rAddress", "rObjective",
    "rEducation", "rSkills", "rProjects", "rExperience", "rCerts", "rLanguages"];

  // Live update preview on every input
  fields.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", updatePreview);
  });

  // Validate + print on submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    const required = ["rName", "rEmail", "rPhone", "rObjective", "rEducation", "rSkills"];
    required.forEach((id) => {
      const el = document.getElementById(id);
      if (el) clearError(el);
      if (el && !el.value.trim()) { showError(el, "This field is required"); valid = false; }
    });

    const email = document.getElementById("rEmail");
    if (email && !isValidEmail(email.value)) { showError(email, "Enter a valid email"); valid = false; }

    if (!valid) return;

    // Check checklist progress
    const allChecked = document.querySelectorAll(".checklist input[type='checkbox']:checked").length;
    const total = document.querySelectorAll(".checklist input[type='checkbox']").length;
    if (allChecked < total) {
      alert("Please complete the resume checklist before downloading. (" + allChecked + "/" + total + " checked)");
      return;
    }

    updatePreview();
    window.print();
  });

  updatePreview();
}

/* Build the live preview HTML from form values */
function updatePreview() {
  const preview = document.getElementById("livePreview");
  if (!preview) return;

  const val = (id) => (document.getElementById(id) ? document.getElementById(id).value.trim() : "");
  const ph = (text) => `<span class="ph">${text}</span>`;

  const name = val("rName") || ph("Your Name");
  const email = val("rEmail") || ph("your.email@example.com");
  const phone = val("rPhone") || ph("+91 98765 43210");
  const address = val("rAddress") || ph("City, State, India");
  const objective = val("rObjective") || ph("A short career objective describing your goals and strengths...");
  const education = val("rEducation") || ph("Your education details (degree, college, year, %)");
  const skills = val("rSkills") || ph("Skill 1, Skill 2, Skill 3, ...");
  const projects = val("rProjects") || ph("Project Name - Brief description of what you built");
  const experience = val("rExperience") || ph("Internship / work experience (or write 'Fresher')");
  const certs = val("rCerts") || ph("Certifications you have completed");
  const languages = val("rLanguages") || ph("English, Hindi, ...");

  // Convert multi-line text to <li> items
  const toList = (text) =>
    text
      .split("\n")
      .filter((l) => l.trim())
      .map((l) => `<li>${escapeHtml(l.trim())}</li>`)
      .join("");

  preview.innerHTML = `
    <h1>${name}</h1>
    <p class="contact">${email} | ${phone} | ${address}</p>
    <h2>Career Objective</h2>
    <p class="obj">${objective}</p>
    <h2>Education</h2>
    <ul>${toList(education) || "<li>" + ph("Education details") + "</li>"}</ul>
    <h2>Skills</h2>
    <ul>${toList(skills) || "<li>" + ph("Skills") + "</li>"}</ul>
    <h2>Projects</h2>
    <ul>${toList(projects) || "<li>" + ph("Projects") + "</li>"}</ul>
    <h2>Experience</h2>
    <ul>${toList(experience) || "<li>" + ph("Experience") + "</li>"}</ul>
    <h2>Certifications</h2>
    <ul>${toList(certs) || "<li>" + ph("Certifications") + "</li>"}</ul>
    <h2>Languages</h2>
    <p>${languages}</p>
    <h2>Declaration</h2>
    <p class="obj">I hereby declare that the above information is true to the best of my knowledge.</p>
  `;
}

/* ---------- 8. Checklist progress bar ---------- */
function initChecklist() {
  const boxes = document.querySelectorAll(".checklist input[type='checkbox']");
  if (!boxes.length) return;

  const bar = document.getElementById("checklistBar");
  const label = document.getElementById("checklistCount");

  const update = () => {
    const checked = document.querySelectorAll(".checklist input[type='checkbox']:checked").length;
    const pct = (checked / boxes.length) * 100;
    if (bar) bar.style.width = pct + "%";
    if (label) label.textContent = checked + " / " + boxes.length + " completed";
  };

  boxes.forEach((b) => b.addEventListener("change", update));
  update();
}

/* ---------- 9. Helper functions ---------- */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(el, msg) {
  const group = el.closest(".form-group");
  if (!group) return;
  group.classList.add("invalid");
  const err = group.querySelector(".err");
  if (err) err.textContent = msg;
}

function clearError(el) {
  const group = el.closest(".form-group");
  if (group) group.classList.remove("invalid");
}

/* Escape user input to prevent HTML injection in preview */
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

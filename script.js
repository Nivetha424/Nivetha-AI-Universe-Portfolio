import * as THREE from "three";

const canvas = document.querySelector("#universe");
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const starGeometry = new THREE.BufferGeometry();
const starCount = 1600;
const positions = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
  positions[i * 3] = (Math.random() - 0.5) * 22;
  positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
  positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
}
starGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
const stars = new THREE.Points(
  starGeometry,
  new THREE.PointsMaterial({ color: 0xaaa4ff, size: 0.018, transparent: true, opacity: 0.8 })
);
scene.add(stars);

const glowGeometry = new THREE.BufferGeometry();
const glowPositions = new Float32Array(700 * 3);
for (let i = 0; i < 700; i++) {
  const radius = 2.1 + Math.random() * 2.5;
  const angle = Math.random() * Math.PI * 2;
  glowPositions[i * 3] = Math.cos(angle) * radius;
  glowPositions[i * 3 + 1] = (Math.random() - 0.5) * 1.1;
  glowPositions[i * 3 + 2] = Math.sin(angle) * radius * 0.45;
}
glowGeometry.setAttribute("position", new THREE.BufferAttribute(glowPositions, 3));
const nebula = new THREE.Points(
  glowGeometry,
  new THREE.PointsMaterial({ color: 0x7d5cff, size: 0.035, transparent: true, opacity: 0.48 })
);
scene.add(nebula);

const core = new THREE.Mesh(
  new THREE.IcosahedronGeometry(0.75, 2),
  new THREE.MeshBasicMaterial({ color: 0x6c4bd6, wireframe: true, transparent: true, opacity: 0.12 })
);
core.position.set(2.6, -0.8, -2);
scene.add(core);

let mouseX = 0;
let mouseY = 0;
window.addEventListener("pointermove", (event) => {
  mouseX = (event.clientX / window.innerWidth - 0.5) * 0.35;
  mouseY = (event.clientY / window.innerHeight - 0.5) * 0.2;
  const glow = document.querySelector(".cursor-glow");
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

function animate() {
  requestAnimationFrame(animate);
  stars.rotation.y += 0.00012;
  nebula.rotation.y -= 0.0002;
  core.rotation.x += 0.002;
  core.rotation.y += 0.003;
  camera.position.x += (mouseX - camera.position.x) * 0.025;
  camera.position.y += (-mouseY - camera.position.y) * 0.025;
  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

const menuToggle = document.querySelector("#menuToggle");
const navigation = document.querySelector("#navigation");
menuToggle.addEventListener("click", () => navigation.classList.toggle("open"));
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navigation.classList.remove("open"));
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.querySelector("#year").textContent = new Date().getFullYear();

async function loadGitHubRepos() {
  const status = document.querySelector("#githubStatus");
  const grid = document.querySelector("#repoGrid");
  try {
    const response = await fetch("https://api.github.com/users/Nivetha424/repos?sort=updated&per_page=6");
    if (!response.ok) throw new Error("GitHub could not return the repositories.");
    const repos = await response.json();
    const visibleRepos = repos.filter((repo) => !repo.fork);
    status.textContent = visibleRepos.length ? "Latest public repositories from @Nivetha424" : "No public repositories found yet.";
    grid.innerHTML = "";
    visibleRepos.forEach((repo) => {
      const card = document.createElement("article");
      card.className = "repo-card glass reveal visible";
      const title = document.createElement("h3");
      title.textContent = repo.name;
      const description = document.createElement("p");
      description.textContent = repo.description || "No description added yet.";
      const meta = document.createElement("div");
      meta.className = "repo-meta";
      const language = document.createElement("span");
      language.textContent = repo.language || "Project";
      const stars = document.createElement("span");
      stars.textContent = `★ ${repo.stargazers_count}`;
      const updated = document.createElement("span");
      updated.textContent = new Date(repo.updated_at).toLocaleDateString();
      meta.append(language, stars, updated);
      const link = document.createElement("a");
      link.href = repo.html_url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = "View repository ↗";
      card.append(title, description, meta, link);
      grid.appendChild(card);
    });
  } catch (error) {
    status.textContent = "GitHub repositories could not be loaded right now. Use the profile link below.";
    console.error(error);
  }
}
loadGitHubRepos();

const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");
contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitButton = contactForm.querySelector("button[type='submit']");
  submitButton.disabled = true;
  submitButton.textContent = "Sending…";
  formStatus.textContent = "";
  const formData = Object.fromEntries(new FormData(contactForm).entries());

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Message could not be sent.");
    formStatus.textContent = result.message;
    contactForm.reset();
  } catch (error) {
    formStatus.textContent = error.message;
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Send message <span>↗</span>';
  }
});

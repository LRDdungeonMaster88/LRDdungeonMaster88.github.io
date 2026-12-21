(() => {
  // Mobile navigation toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Highlight active navigation link
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === current || (current === "" && href === "index.html")) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Screenshot lightbox modal
  const shotButtons = document.querySelectorAll("[data-lightbox]");
  if (shotButtons.length > 0) {
    const box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Image preview");
    box.innerHTML = `
      <div class="lightbox-inner">
        <img src="" alt="" />
        <div class="lightbox-bar">
          <span class="lightbox-caption"></span>
          <button type="button" class="btn btn-secondary btn-sm lightbox-close">Close (Esc)</button>
        </div>
      </div>
    `;
    document.body.appendChild(box);

    const imgEl = box.querySelector("img");
    const capEl = box.querySelector(".lightbox-caption");
    const closeBtn = box.querySelector(".lightbox-close");

    const close = () => box.classList.remove("open");

    shotButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-src");
        const caption = btn.getAttribute("data-caption") || "";
        imgEl.src = src;
        imgEl.alt = caption;
        capEl.textContent = caption;
        box.classList.add("open");
        closeBtn.focus();
      });
    });

    closeBtn.addEventListener("click", close);
    box.addEventListener("click", (e) => {
      if (e.target === box) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && box.classList.contains("open")) close();
    });
  }
})();

// Progressive enhancement: submit via fetch and show the result inline.
// Without JS the form still posts to /api/contact, which redirects back with ?sent=1.
document.querySelectorAll("[data-contact-form]").forEach((form) => {
  const status = form.querySelector(".form-status");
  if (new URLSearchParams(location.search).get("sent") === "1") {
    status.textContent = "Thank you. Your message has been sent.";
    status.scrollIntoView({ block: "center" });
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const button = form.querySelector("button[type=submit]");
    button.disabled = true;
    status.textContent = "Sending…";
    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        form.reset();
        status.textContent = "Thank you. Your message has been sent.";
      } else {
        status.textContent = data.error || "Sorry, something went wrong. Please try again.";
      }
    } catch {
      status.textContent = "Sorry, something went wrong. Please try again.";
    } finally {
      button.disabled = false;
      if (window.turnstile) window.turnstile.reset();
    }
  });
});

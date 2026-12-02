document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("nav a");
  links.forEach(link => {
    link.addEventListener("click", () => {
      document.body.classList.add("page-loading");
      setTimeout(() => document.body.classList.remove("page-loading"), 250);
    });
  });

  const pledge = document.getElementById("pledgeBtn");
  const message = document.getElementById("pledgeMessage");
  if (pledge && message) {
    pledge.addEventListener("click", () => {
      const checked = [...document.querySelectorAll('.checklist input[type="checkbox"]')].filter(x => x.checked).length;
      if (!checked) {
        message.textContent = "Choose at least one action to make your pledge.";
        return;
      }
      message.textContent = `🌱 Pledge accepted! You selected ${checked} action${checked > 1 ? "s" : ""}. Small steps create collective impact.`;
      pledge.textContent = "✓ PLEDGE RECORDED";
    });
  }
});

// Simple hover animation for icons
document.querySelectorAll(".socials i").forEach(icon => {
  icon.addEventListener("mouseover", () => {
    icon.style.transform = "scale(1.1)";
    icon.style.transition = "0.2s";
  });

  icon.addEventListener("mouseout", () => {
    icon.style.transform = "scale(1)";
  });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-item");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {

    // Remove active class
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    projects.forEach(project => {
      const category = project.dataset.category;

      if (filter === "all" || category.includes(filter)) {
        project.style.display = "block";
      } else {
        project.style.display = "none";
      }
    });
  });
});

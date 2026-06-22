const toggleMenu = () => {
  const hamburger = document.querySelector("[data-hamburger]");
  if (!hamburger) {
    return;
  }
  hamburger.addEventListener("click", (e) => {
    e.preventDefault();
    hamburger.classList.toggle("hamburger--open");
  });
};

export const init = () => {
  toggleMenu();
};

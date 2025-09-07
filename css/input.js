const mobileMenuToggle = document.querySelector("#mobile_menu_toggle");
const closeMobileMenu = document.querySelector("#close_mobile_menu");
const mobileMenu = document.querySelector("#mobile_menu");
const searchBar = document.querySelector("#search_bar");
const inputSearch = document.querySelector("#input_search");

searchBar.addEventListener("click", () => {
  inputSearch.classList.toggle("hidden");
  searchBar.classList.toggle("hidden");
});

const menuToggle = () => {
  mobileMenu.classList.toggle("hidden");
  mobileMenuToggle.classList.toggle("hidden");
  closeMobileMenu.classList.toggle("hidden");
};

mobileMenuToggle.addEventListener("click", menuToggle);
closeMobileMenu.addEventListener("click", menuToggle);

// const toggleMenu = () => {
//   [mobileMenu, mobileMenuToggle, closeMobileMenu].forEach((e) =>
//     e.classList.toggle("hidden")
//   );
// };

// mobileMenuToggle.addEventListener("click", toggleMenu);
// closeMobileMenu.addEventListener("click", toggleMenu);

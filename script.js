
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const form = document.getElementById("travel-form");

if (form) {
  form.addEventListener("submit", event => {
    event.preventDefault();

    const data = new FormData(form);

    const message = [
      "Hello Jayaninganna Travels, I would like to make a travel enquiry.",
      `Name: ${data.get("name")}`,
      `Destination: ${data.get("destination")}`,
      `Travel type: ${data.get("type")}`,
      `Travellers: ${data.get("travellers")}`,
      `Additional details: ${data.get("message") || "Not provided"}`
    ].join("\n");

    window.open(
      `https://wa.me/919844756083?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener"
    );
  });
}

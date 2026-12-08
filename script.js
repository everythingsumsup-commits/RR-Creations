/* ==========================================================
   RR Creations - script.js
   1. Contact settings   2. Mobile menu   3. Gallery filter
   4. Photo viewer (lightbox)   5. Enquiry form
   ========================================================== */

/* 1. CONTACT SETTINGS - edit only this line.
   Write the number with country code and no + or spaces. Example: 919876543210 */
const PHONE_NUMBER = "919172082031";

const numberIsSet = !PHONE_NUMBER.includes("X");
const whatsappLink = document.getElementById("whatsappLink");
const callLink = document.getElementById("callLink");

if (numberIsSet) {
  whatsappLink.href = "https://wa.me/" + PHONE_NUMBER;
  callLink.href = "tel:+" + PHONE_NUMBER;
}

/* 2. MOBILE MENU: the Menu button shows/hides the links */
const menuButton = document.getElementById("menuButton");
const menuList = document.getElementById("menuList");

menuButton.addEventListener("click", function () {
  const isOpen = menuList.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Close the menu after a link is tapped
menuList.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    menuList.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

/* 3. GALLERY FILTER: show only the photos of the chosen category */
const filterButtons = document.querySelectorAll(".filter");
const pieces = document.querySelectorAll(".piece");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const chosen = button.dataset.filter;       // e.g. "keychains" or "all"

    filterButtons.forEach(function (other) {
      other.classList.remove("active");
      other.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    pieces.forEach(function (piece) {
      const matches = chosen === "all" || piece.dataset.category === chosen;
      piece.classList.toggle("is-hidden", !matches);
    });
  });
});

/* 4. PHOTO VIEWER: tap a photo to see it large */
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

document.getElementById("gallery").addEventListener("click", function (event) {
  if (event.target.tagName === "IMG") {
    lightboxImage.src = event.target.src;
    lightboxImage.alt = event.target.alt;
    lightbox.hidden = false;
  }
});

function closeLightbox() {
  lightbox.hidden = true;
}
lightbox.addEventListener("click", function (event) {
  if (event.target !== lightboxImage) closeLightbox();   // click outside the photo
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closeLightbox();
});

/* 5. ENQUIRY FORM: check the fields, then open WhatsApp with the message ready */
const form = document.getElementById("enquiryForm");
const statusText = document.getElementById("formStatus");

function showStatus(text, type) {
  statusText.textContent = text;
  statusText.className = "form-status " + type;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();                       // stop the page from reloading

  const nameField = document.getElementById("name");
  const messageField = document.getElementById("message");
  const interest = document.getElementById("interest").value;
  const name = nameField.value.trim();
  const message = messageField.value.trim();

  nameField.classList.toggle("field-error", name.length < 2);
  messageField.classList.toggle("field-error", message.length < 10);

  if (name.length < 2) {
    showStatus("Please enter your name.", "error");
    return;
  }
  if (message.length < 10) {
    showStatus("Please write a short message (at least 10 characters).", "error");
    return;
  }
  if (!numberIsSet) {
    showStatus("WhatsApp number is not added yet. See PHONE_NUMBER in js/script.js.", "error");
    return;
  }

  const text = "Hello RR Creations, I am " + name + ". I am interested in: " + interest + ". " + message;
  window.open("https://wa.me/" + PHONE_NUMBER + "?text=" + encodeURIComponent(text), "_blank");
  showStatus("Opening WhatsApp. Press send there to place your enquiry.", "ok");
  form.reset();
});

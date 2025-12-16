"use strict";
const showModal = document.querySelectorAll(".modal-window");
const modal = document.querySelector(".modal");
const closeModal = document.querySelector(".close-modal");
const overlay = document.querySelector(".overlay");
// const hidden = document.querySelectorAll(".hidden");
const open = function () {
  overlay.classList.remove("hidden");
  modal.classList.remove("hidden");
};
for (let i = 0; i < showModal.length; i++) {
  showModal[i].addEventListener("click", open);
}
const close = function () {
  overlay.classList.add("hidden");
  modal.classList.add("hidden");
};
closeModal.addEventListener("click", close);
overlay.addEventListener("click", close);

document.addEventListener("keydown", function (e) {
  // console.log(e.key);
  if (e.key == "Escape") {
    close();
  }
});

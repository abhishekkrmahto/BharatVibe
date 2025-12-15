const reelBtn = document.getElementById("reelBtn");
const popup = document.getElementById("popup");
const close = document.getElementById("closePopup");
const frame = document.getElementById("reelFrame");

popup.style.display = "none";

const videoArr = [
  "https://www.youtube.com/embed/SXAVHz9Vi8A?autoplay=1",
  "https://www.youtube.com/embed/6TB_eLj4NkE?autoplay=1",
  "https://www.youtube.com/embed/zWP0N3F1mac?autoplay=1",
  "https://www.youtube.com/embed/AF47FnjrSis?autoplay=1",
  "https://www.youtube.com/embed/qwUO5MuzLW0?autoplay=1",

  "https://www.youtube.com/embed/uy0JzoHmAvI?autoplay=1",
  "https://www.youtube.com/embed/cshpyr1viQg?autoplay=1",
  "https://www.youtube.com/embed/kVh02ZcHuA8?autoplay=1",
  "https://www.youtube.com/embed/Qchrz4_aAPQ?autoplay=1",
  "https://www.youtube.com/embed/J1pbhmGxOZA?autoplay=1"
];



let index = 0;

function playReel() {
  if (index >= videoArr.length) {
    index = 0;
  }
  frame.src = videoArr[index];
  index++;
}

reelBtn.addEventListener("click", function (e) {
  e.preventDefault();
  popup.style.display = "flex";
  document.body.style.backgroundColor ="rgba(55, 55, 55, 0.162)"
  index = 0;
  playReel();
});

close.addEventListener("click", function () {
  popup.style.display = "none";
  document.body.style.backgroundColor ="white"
  frame.src = "";
});

const prev = document.getElementById("prev");
const next = document.getElementById("next");

prev.addEventListener("click", () => {
  index = index - 2;
  if (index < 0) index = videoArr.length - 1;
  playReel();
});

next.addEventListener("click", () => {
  playReel();
});

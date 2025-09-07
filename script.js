// Page Navigation
function goToPage(pageNum) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(`page${pageNum}`).classList.add("active");

  if (pageNum === 4) startTypewriter();
}

// No Button Moves Away
const noBtn = document.getElementById("noBtn");
if (noBtn) {
  noBtn.addEventListener("mouseover", () => {
    noBtn.style.position = "absolute";
    noBtn.style.top = Math.random() * 80 + "%";
    noBtn.style.left = Math.random() * 80 + "%";
  });
}

// Flip Cards
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });
});

// Typewriter Effect
const message = "On this special day, I just want to remind you how truly important you are to me. From our very first picture at your housewarming to all the crazy,sweet and cute moments we’ve shared, every memory feels like a treasure. Your heart is so pure, and your nature — so wonderfully childish and playful — should always remain just like this. You’re not just my best friend — you’re the person who makes life brighter, happier, and so much more meaningful. I don’t just want you in my today, I want you in all my tomorrows… till the very end of my life. 💕 And I can never ever afford to loose youu neverrrr!!! You're just mine 🫂 ";
let i = 0;
function startTypewriter() {
  const el = document.getElementById("typewriter");
  el.textContent = "";
  i = 0;
  function typing() {
    if (i < message.length) {
      el.textContent += message.charAt(i);
      i++;
      setTimeout(typing, 50);
    }
  }
  typing();
}

// Scratch Card
const canvas = document.getElementById("scratch");
if (canvas) {
  const ctx = canvas.getContext("2d");
  const width = canvas.width = 300;
  const height = canvas.height = 150;

  ctx.fillStyle = "gray";
  ctx.fillRect(0, 0, width, height);

  let isDrawing = false;
  canvas.addEventListener("mousedown", () => isDrawing = true);
  canvas.addEventListener("mouseup", () => isDrawing = false);
  canvas.addEventListener("mousemove", (e) => {
    if (isDrawing) {
      const x = e.offsetX;
      const y = e.offsetY;
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

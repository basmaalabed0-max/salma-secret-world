
const welcome = document.getElementById("welcome");
const island = document.getElementById("island");
const enterButton = document.getElementById("enterWorld");
const speech = document.getElementById("speech");

// نجوم صغيرة متحركة
const starsContainer = document.querySelector(".stars");

for (let i = 0; i < 45; i++) {
  const star = document.createElement("span");

  star.textContent = "✦";
  star.style.position = "fixed";
  star.style.left = Math.random() * 100 + "vw";
  star.style.top = Math.random() * 100 + "vh";
  star.style.fontSize = (Math.random() * 9 + 5) + "px";
  star.style.color = "#e7c5ff";
  star.style.opacity = Math.random() * 0.7 + 0.2;
  star.style.pointerEvents = "none";
  star.style.zIndex = "0";
  star.style.animation = `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite alternate`;

  document.body.appendChild(star);
}

// دخول الجزيرة السحرية
enterButton.addEventListener("click", () => {
  welcome.style.display = "none";
  island.style.display = "block";

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  // ظهور لومي المفاجئ
  speech.style.opacity = "0";

  setTimeout(() => {
    speech.style.transition = "opacity 1s ease";
    speech.style.opacity = "1";
  }, 900);
});

// حركة ظهور النجوم
const style = document.createElement("style");

style.textContent = `
  @keyframes twinkle {
    from {
      opacity: 0.2;
      transform: scale(0.7) rotate(0deg);
    }
    to {
      opacity: 1;
      transform: scale(1.3) rotate(35deg);
    }
  }
`;

document.head.appendChild(style);

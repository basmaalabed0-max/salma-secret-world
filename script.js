
// SALMA'S SECRET WORLD
// LUMI is the only character 🦋

const sceneIds = [
  "welcome",
  "entrance",
  "crazy",
  "lucky",
  "mirror",
  "final"
];

const progressNumbers = {
  welcome: "00 / 05",
  entrance: "01 / 05",
  crazy: "02 / 05",
  lucky: "03 / 05",
  mirror: "04 / 05",
  final: "05 / 05"
};

// Magical stars
const stars = document.getElementById("stars");

for (let i = 0; i < 65; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.textContent = Math.random() > .5 ? "✦" : "·";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.setProperty("--duration", (2 + Math.random() * 4) + "s");
  star.style.fontSize = (7 + Math.random() * 12) + "px";
  stars.appendChild(star);
}

// Scene navigation
function goTo(sceneId) {
  if (!sceneIds.includes(sceneId)) return;

  document.querySelectorAll(".scene").forEach(scene => {
    scene.classList.remove("active");
  });

  document.getElementById(sceneId).classList.add("active");
  document.getElementById("progress").textContent =
    progressNumbers[sceneId];

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function enterWorld() {
  goTo("entrance");
}

// Crazy room questions
const crazyQuestions = [
  {
    question: "لو صحيتِ ولقيتي حالك غير مرئية، شو أول إشي بتعمليه؟",
    answers: [
      "أخوف الناس 🙊",
      "أروح آكل بدون ما حدا يشوفني 😂",
      "أرجع أنام، مش ناقصني 🤣"
    ]
  },
  {
    question: "لو لومي أعطتك قوة خارقة ليوم واحد، شو بتختاري؟",
    answers: [
      "أقرأ أفكار الناس 👀",
      "أطير فوق العالم 🦋",
      "أوقف الوقت وأنام زيادة 😂"
    ]
  },
  {
    question: "لو لازم تعيشي داخل فيلم، شو بتختاري؟",
    answers: [
      "فيلم مغامرات",
      "فيلم كوميدي",
      "فيلم خيالي وسحري ✨"
    ]
  }
];

let crazyIndex = 0;
let crazyAnswered = false;

function loadCrazyQuestion() {
  const item = crazyQuestions[crazyIndex];

  document.getElementById("crazyQuestion").textContent =
    item.question;

  const choices = document.getElementById("crazyChoices");
  choices.innerHTML = "";

  item.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.onclick = () => answerCrazy(button);
    choices.appendChild(button);
  });

  document.getElementById("crazyFeedback").textContent = "";
  document.getElementById("crazyNext").hidden = true;
  crazyAnswered = false;
}

function answerCrazy(button) {
  if (crazyAnswered) return;

  crazyAnswered = true;

  document.querySelectorAll("#crazyChoices button").forEach(b => {
    b.disabled = true;
  });

  button.classList.add("selected");

  const messages = [
    "هههههههه كنت متوقعة منك هيك! 😂",
    "اختيار خطير يا سلومي! 🙊",
    "لومي مش مصدقة إجابتك! 🦋"
  ];

  document.getElementById("crazyFeedback").textContent =
    messages[Math.floor(Math.random() * messages.length)];

  document.getElementById("crazyNext").hidden = false;
}

function nextCrazy() {
  crazyIndex++;

  if (crazyIndex >= crazyQuestions.length) {
    document.getElementById("crazyQuestion").textContent =
      "نجحتي باختبار الهبل! 🏆";

    document.getElementById("crazyChoices").innerHTML = "";
    document.getElementById("crazyFeedback").textContent =
      "لومي بتعلن إنك أخطر وحدة دخلت الغرفة 😂💜";

    document.getElementById("crazyNext").hidden = true;
    return;
  }

  loadCrazyQuestion();
}

// Lucky wheel
const wheelPrizes = [
  "💌 رسالة: إنتِ تستاهلي كل الأشياء الحلوة.",
  "⭐ مهمة: ابتسمي وخدي صورة حلوة لنفسك!",
  "🎁 مفاجأة: لومي بتبعتلك حضن كبير 🫂",
  "🙊 حظك اليوم: يومك مليان ضحك!"
];

let wheelSpinning = false;
let wheelRotation = 0;

function spinWheel() {
  if (wheelSpinning) return;

  wheelSpinning = true;

  const button = document.getElementById("spinButton");
  const wheel = document.getElementById("wheel");
  const result = document.getElementById("wheelResult");

  button.disabled = true;
  result.textContent = "لومي بتدور على حظك... ✨";

  const prizeIndex = Math.floor(Math.random() * wheelPrizes.length);
  const extraRotation = 1800 + Math.random() * 720;

  wheelRotation += extraRotation;
  wheel.style.transform = `rotate(${wheelRotation}deg)`;

  setTimeout(() => {
    result.textContent = wheelPrizes[prizeIndex];
    button.disabled = false;
    button.textContent = "لفّي مرة ثانية!";
    wheelSpinning = false;
  }, 4100);
}

// Magic mirror riddle
let mirrorSolved = false;

function answerMirror(answer, button) {
  if (mirrorSolved) return;

  const feedback = document.getElementById("mirrorFeedback");

  if (answer === "الحفرة") {
    mirrorSolved = true;
    button.classList.add("selected");
    document.querySelectorAll(".mirror .choices button").forEach(b => {
      b.disabled = true;
    });
    feedback.textContent =
      "صححح! 👏 كل ما أخذنا من الحفرة كبرت! لومي فخورة فيكي 💜";
  } else {
    feedback.textContent = "مممم مش هيك! جربي مرة ثانية يا سلومي 🙊";
  }
}

// Secret star
function findSecret() {
  document.getElementById("secretMessage").hidden = false;
}

function closeSecret() {
  document.getElementById("secretMessage").hidden = true;
}

// Final surprise
function showFinalSurprise() {
  const surprise = document.getElementById("finalSurprise");
  surprise.hidden = false;
  surprise.scrollIntoView({ behavior: "smooth", block: "center" });
}

// Initialize
loadCrazyQuestion();

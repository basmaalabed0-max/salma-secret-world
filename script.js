// SALMA'S SECRET WORLD — island edition
"use strict";

const sceneIds = ["welcome","entrance","island","crazy","lucky","mirror","wish","final"];
const progressNumbers = {
  welcome:"00 / 05", entrance:"00 / 05", island:"00 / 05",
  crazy:"01 / 05", lucky:"02 / 05", mirror:"03 / 05",
  wish:"04 / 05", final:"05 / 05"
};

function goTo(sceneId){
  const target = document.getElementById(sceneId);
  if (!target || !sceneIds.includes(sceneId)) {
    console.error("SALMA'S SECRET WORLD: scene not found:", sceneId);
    return false;
  }
  document.querySelectorAll(".scene").forEach(scene => scene.classList.remove("active"));
  target.classList.add("active");
  const progress = document.getElementById("progress");
  if (progress) progress.textContent = progressNumbers[sceneId] || "00 / 05";
  window.scrollTo({top:0, behavior:"smooth"});
  return true;
}
function enterWorld(){ return goTo("entrance"); }

// Explicit global functions keep all existing inline buttons working on GitHub Pages.
window.goTo = goTo;
window.enterWorld = enterWorld;

function createStars(){
  const stars = document.getElementById("stars");
  if (!stars || stars.dataset.ready === "true") return;
  stars.dataset.ready = "true";
  for (let i=0; i<75; i++){
    const star = document.createElement("span");
    star.className = "star";
    star.textContent = Math.random() > .5 ? "✦" : "·";
    star.style.left = Math.random()*100 + "%";
    star.style.top = Math.random()*100 + "%";
    star.style.setProperty("--duration", (2+Math.random()*4) + "s");
    star.style.fontSize = (7+Math.random()*12) + "px";
    stars.appendChild(star);
  }
}

const crazyQuestions = [
 {question:"لو لومي خبّت جناحاتها وصارت إنسانة ليوم واحد، شو أول مغامرة بتعمليها معها؟",answers:["نروح نعمل مقلب بالعالم 🙊","نختفي بمكان ونضحك على الكل 😂","نروح نكتشف مكان غريب ✨"]},
 {question:"لو كوتي صارت تحكي لمدة ساعة، شو أول سؤال بتسأليها؟",answers:["شو بتعملي وأنا مش بالبيت؟ 👀","ليش بتتدلعي عليّ؟ 😂","مين بتحبي أكثر؟ 🙊"]},
 {question:"لو لقيتي باب سري بالجزيرة، شو بتتوقعي تلاقي وراه؟",answers:["كنز نادر 💎","مكان دافئ وهادي 🌙","مفاجأة مستحيل أتوقعها 🎁"]}
];
let crazyIndex = 0, crazyAnswered = false;

function loadCrazyQuestion(){
  const item = crazyQuestions[crazyIndex];
  const number = document.getElementById("crazyNumber");
  const question = document.getElementById("crazyQuestion");
  const choices = document.getElementById("crazyChoices");
  const feedback = document.getElementById("crazyFeedback");
  const next = document.getElementById("crazyNext");
  if (!item || !number || !question || !choices || !feedback || !next) return;
  number.textContent = "MISSION 0" + (crazyIndex+1);
  question.textContent = item.question;
  choices.innerHTML = "";
  item.answers.forEach(answer => {
    const button = document.createElement("button");
    button.type = "button"; button.textContent = answer;
    button.onclick = () => answerCrazy(button);
    choices.appendChild(button);
  });
  feedback.textContent = ""; next.hidden = true; crazyAnswered = false;
}
function answerCrazy(button){
  if (crazyAnswered) return;
  crazyAnswered = true;
  document.querySelectorAll("#crazyChoices button").forEach(b => b.disabled = true);
  button.classList.add("selected");
  const messages = ["ههههه كنت حاسة إنك رح تختاري هيك! 😂","اختيار خطير يا سلومي! 🙊","لومي موافقة... بس لا تورطيني! 🦋"];
  const feedback = document.getElementById("crazyFeedback");
  if (feedback) feedback.textContent = messages[Math.floor(Math.random()*messages.length)];
  const next = document.getElementById("crazyNext");
  if (next){ next.hidden = false; next.textContent = crazyIndex === crazyQuestions.length-1 ? "خلصت المهمات! ارجعي للجزيرة" : "المهمة التالية ←"; }
}
function nextCrazy(){
  if (crazyIndex >= crazyQuestions.length-1){
    const question = document.getElementById("crazyQuestion");
    const choices = document.getElementById("crazyChoices");
    const feedback = document.getElementById("crazyFeedback");
    const next = document.getElementById("crazyNext");
    if (question) question.textContent = "نجحتي بمهمات غرفة الهبل! 🏆";
    if (choices) choices.innerHTML = "";
    if (feedback) feedback.textContent = "لومي بتعلن إنك بطلة الجزيرة الرسمية 😂💜";
    if (next) next.hidden = true;
    return;
  }
  crazyIndex++; loadCrazyQuestion();
}

let chestOpened = false;
function openTreasure(){
  if (chestOpened) return;
  chestOpened = true;
  const chest = document.getElementById("treasureChest");
  const result = document.getElementById("treasureResult");
  const button = document.getElementById("openChest");
  if (chest) chest.textContent = "💎";
  if (result) result.textContent = "لقيتي كنزك النادر: صندوق مليان أشياء حلوة، ومجوهرات، وأمنيات... بس أغلى كنز فيه هو كل الفرح اللي بتستاهليه. 💜";
  if (button){ button.textContent = "كنزك صار إلك 💜"; button.disabled = true; }
}
let mirrorAnswered = false;
function mirrorChoice(button, choice){
  if (mirrorAnswered) return;
  mirrorAnswered = true;
  document.querySelectorAll(".mirror-choices button").forEach(b => b.disabled = true);
  if (button) button.classList.add("selected");
  const feedback = document.getElementById("mirrorFeedback");
  if (feedback) feedback.textContent = "هاي الأمنية اللي اخترتيها... يا رب تشوفيها حقيقة وتكون أيامك مليانة " + choice + " ✨";
}
let wishRevealed = false;
function revealWish(){
  if (wishRevealed) return;
  wishRevealed = true;
  const box = document.getElementById("wishBox");
  const result = document.getElementById("wishResult");
  if (box) box.textContent = "💜";
  if (result) result.textContent = "أمنيتك الصغيرة: يا رب يجيكي رزق يطمن قلبك، وفرح يطوّل، وأخبار حلوة تغيّر أيامك للأحلى. وخلي كوتي دايماً جنبك! 🐈";
}
function findSecret(){ const message = document.getElementById("secretMessage"); if (message) message.hidden = false; }
function closeSecret(){ const message = document.getElementById("secretMessage"); if (message) message.hidden = true; }
function showFinalSurprise(){
  const surprise = document.getElementById("finalSurprise");
  if (!surprise) return;
  surprise.hidden = false;
  surprise.scrollIntoView({behavior:"smooth", block:"center"});
}

Object.assign(window, {answerCrazy,nextCrazy,openTreasure,mirrorChoice,revealWish,findSecret,closeSecret,showFinalSurprise});

function initializeWorld(){ createStars(); loadCrazyQuestion(); }
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initializeWorld, {once:true});
else initializeWorld();

// SALMA'S SECRET WORLD — island edition
const sceneIds = ["welcome","entrance","island","crazy","lucky","mirror","wish","final"];
const progressNumbers = {
  welcome:"00 / 05", entrance:"00 / 05", island:"00 / 05",
  crazy:"01 / 05", lucky:"02 / 05", mirror:"03 / 05",
  wish:"04 / 05", final:"05 / 05"
};

const stars = document.getElementById("stars");
for (let i=0;i<75;i++){
  const star=document.createElement("span");
  star.className="star";
  star.textContent=Math.random()>.5?"✦":"·";
  star.style.left=Math.random()*100+"%";
  star.style.top=Math.random()*100+"%";
  star.style.setProperty("--duration",(2+Math.random()*4)+"s");
  star.style.fontSize=(7+Math.random()*12)+"px";
  stars.appendChild(star);
}

function goTo(sceneId){
  if(!sceneIds.includes(sceneId)) return;
  document.querySelectorAll(".scene").forEach(scene=>scene.classList.remove("active"));
  document.getElementById(sceneId).classList.add("active");
  document.getElementById("progress").textContent=progressNumbers[sceneId];
  window.scrollTo({top:0,behavior:"smooth"});
}
function enterWorld(){goTo("entrance");}

// Playful missions: these are playful prompts, not assumed answers about Salma.
const crazyQuestions=[
 {question:"لو لومي خبّت جناحاتها وصارت إنسانة ليوم واحد، شو أول مغامرة بتعمليها معها؟",answers:["نروح نعمل مقلب بالعالم 🙊","نختفي بمكان ونضحك على الكل 😂","نروح نكتشف مكان غريب ✨"]},
 {question:"لو كوتي صارت تحكي لمدة ساعة، شو أول سؤال بتسأليها؟",answers:["شو بتعملي وأنا مش بالبيت؟ 👀","ليش بتتدلعي عليّ؟ 😂","مين بتحبي أكثر؟ 🙊"]},
 {question:"لو لقيتي باب سري بالجزيرة، شو بتتوقعي تلاقي وراه؟",answers:["كنز نادر 💎","مكان دافئ وهادي 🌙","مفاجأة مستحيل أتوقعها 🎁"]}
];
let crazyIndex=0,crazyAnswered=false;
function loadCrazyQuestion(){
 const item=crazyQuestions[crazyIndex];
 document.getElementById("crazyNumber").textContent="MISSION 0"+(crazyIndex+1);
 document.getElementById("crazyQuestion").textContent=item.question;
 const choices=document.getElementById("crazyChoices");choices.innerHTML="";
 item.answers.forEach(answer=>{
  const button=document.createElement("button");button.textContent=answer;
  button.onclick=()=>answerCrazy(button);choices.appendChild(button);
 });
 document.getElementById("crazyFeedback").textContent="";
 document.getElementById("crazyNext").hidden=true;crazyAnswered=false;
}
function answerCrazy(button){
 if(crazyAnswered)return;crazyAnswered=true;
 document.querySelectorAll("#crazyChoices button").forEach(b=>b.disabled=true);
 button.classList.add("selected");
 const messages=["ههههه كنت حاسة إنك رح تختاري هيك! 😂","اختيار خطير يا سلومي! 🙊","لومي موافقة... بس لا تورطيني! 🦋"];
 document.getElementById("crazyFeedback").textContent=messages[Math.floor(Math.random()*messages.length)];
 const next=document.getElementById("crazyNext");next.hidden=false;
 next.textContent=crazyIndex===crazyQuestions.length-1?"خلصت المهمات! ارجعي للجزيرة":"المهمة التالية ←";
}
function nextCrazy(){
 if(crazyIndex>=crazyQuestions.length-1){
  document.getElementById("crazyQuestion").textContent="نجحتي بمهمات غرفة الهبل! 🏆";
  document.getElementById("crazyChoices").innerHTML="";
  document.getElementById("crazyFeedback").textContent="لومي بتعلن إنك بطلة الجزيرة الرسمية 😂💜";
  document.getElementById("crazyNext").hidden=true;return;
 }
 crazyIndex++;loadCrazyQuestion();
}

let chestOpened=false;
function openTreasure(){
 if(chestOpened)return;chestOpened=true;
 document.getElementById("treasureChest").textContent="💎";
 document.getElementById("treasureResult").textContent="لقيتي كنزك النادر: صندوق مليان أشياء حلوة، ومجوهرات، وأمنيات... بس أغلى كنز فيه هو كل الفرح اللي بتستاهليه. 💜";
 const button=document.getElementById("openChest");button.textContent="كنزك صار إلك 💜";button.disabled=true;
}
let mirrorAnswered=false;
function mirrorChoice(button,choice){
 if(mirrorAnswered)return;mirrorAnswered=true;
 document.querySelectorAll(".mirror-choices button").forEach(b=>{b.disabled=true});
 button.classList.add("selected");
 document.getElementById("mirrorFeedback").textContent="هاي الأمنية اللي اخترتيها... يا رب تشوفيها حقيقة وتكون أيامك مليانة "+choice+" ✨";
}
let wishRevealed=false;
function revealWish(){
 if(wishRevealed)return;wishRevealed=true;
 document.getElementById("wishBox").textContent="💜";
 document.getElementById("wishResult").textContent="أمنيتك الصغيرة: يا رب يجيكي رزق يطمن قلبك، وفرح يطوّل، وأخبار حلوة تغيّر أيامك للأحلى. وخلي كوتي دايماً جنبك! 🐈";
}
function findSecret(){document.getElementById("secretMessage").hidden=false}
function closeSecret(){document.getElementById("secretMessage").hidden=true}
function showFinalSurprise(){
 const surprise=document.getElementById("finalSurprise");surprise.hidden=false;
 surprise.scrollIntoView({behavior:"smooth",block:"center"});
}
loadCrazyQuestion();

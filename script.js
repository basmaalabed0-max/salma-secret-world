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

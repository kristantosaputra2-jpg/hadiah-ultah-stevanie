/* =====================================
   LOVE PARTICLE ENGINE
===================================== */

const loveField =
document.getElementById("loveField");

function createLoveParticle() {

    if (!loveField) return;

    const heart =
    document.createElement("div");

    heart.className =
    "loveParticle";

    heart.innerHTML = "❤";

    heart.style.left =
    Math.random() * 100 + "%";

    heart.style.fontSize =
    (8 + Math.random() * 12) + "px";

    heart.style.animationDuration =
    (15 + Math.random() * 20) + "s";

    loveField.appendChild(heart);

    setTimeout(() => {

        if (heart.parentNode) {

            heart.remove();

        }

    }, 35000);

}

for(let i = 0; i < 120; i++){

    createLoveParticle();

}

setInterval(() => {

    createLoveParticle();

},180);

/* =====================================
   AUDIO ENGINE
===================================== */

const bgMusic =
document.getElementById("bgMusic");

function startMusic(){

    if(!bgMusic) return;

    bgMusic.volume = 0.7;

    bgMusic.play()
    .catch(()=>{});

}

/* =====================================
   HEART BUTTON GAME
===================================== */

const heartButton =
document.getElementById("heartButton");

let heartClick = 0;

if(heartButton){

heartButton.addEventListener(
"click",
()=>{

heartClick++;

if(heartClick < 7){

const maxX =
window.innerWidth * 0.30;

const maxY =
window.innerHeight * 0.20;

const x =
(Math.random() * maxX * 2)
- maxX;

const y =
(Math.random() * maxY * 2)
- maxY;

heartButton.style.transform =
`translate(${x}px,${y}px)`;

const span =
heartButton.querySelector("span");

if(span){

span.innerHTML =
`🤭 Hehe (${heartClick}/6)`;

}

return;

}

const span =
heartButton.querySelector("span");

if(span){

span.innerHTML =
"❤️ Oke Aku Menyerah";

}

setTimeout(()=>{

document
.getElementById("openingSection")
.classList.add("hidden");

document
.getElementById("heroSection")
.classList.remove("hidden");

startMusic();

},800);

});
}

/* =====================================
   SECTION MANAGER
===================================== */

const ALL_SECTIONS = [

"heroSection",

"novelSection",

"timelineSection",

"photo1Section",

"photo2Section",

"photo3Section",

"prologSection",

"letterSection",

"endingSection"

];

function hideAllSections(){

ALL_SECTIONS.forEach(id=>{

const el =
document.getElementById(id);

if(el){

el.classList.add(
"hidden"
);

}

});

}

function showSection(id){

hideAllSections();

const target =
document.getElementById(id);

if(target){

target.classList.remove(
"hidden"
);

}

}

/* =====================================
   TYPEWRITER ENGINE
===================================== */

const dialogText =
document.getElementById(
"dialogText"
);

let typingTimer = null;

function typeWriter(text){

if(!dialogText) return;

clearInterval(
typingTimer
);

dialogText.innerHTML = "";

let index = 0;

typingTimer =
setInterval(()=>{

dialogText.innerHTML +=
text.charAt(index);

index++;

if(index >= text.length){

clearInterval(
typingTimer
);

}

},25);

}

/* =====================================
   PLAYER DATA
===================================== */

let userWord = "";

/* =====================================
   HERO BUTTON
===================================== */

const enterStoryBtn =
document.getElementById(
"enterStoryBtn"
);

if(enterStoryBtn){

enterStoryBtn
.addEventListener(
"click",
()=>{

showSection(
"novelSection"
);

loadScene();

});

}
/* =====================================
   STORY ENGINE
===================================== */

const scenes = [

{
type:"dialog",
text:"🤫 Psst..."
},

{
type:"dialog",
text:"Ndut Sayang... hari ini aku mau cerita sedikit ❤️"
},

{
type:"dialog",
text:"Tapi janji ya... jangan buru-buru bacanya."
},

{
type:"input",
text:"Kalau hari ini digambarkan dengan satu kata, kata apa yang kamu pilih?"
},

{
type:"dialog",
text:"Aku suka kata itu ❤️"
},

{
type:"dialog",
text:"Aku bersyukur kamu lahir ke dunia ini dan aku bisa mengenalmu."
},

{
type:"choice",
text:"❤️ Teka-Teki Pertama",
choices:[
"Kita ❤️",
"Avengers 🤣",
"Alumni I3"
],
answer:0
},

{
type:"dialog",
text:"Tahun 2014 kita mulai saling kenal."
},

{
type:"dialog",
text:"Dan ternyata... ada seseorang yang jadi sayang aku."
},

{
type:"dialog",
text:"Sedangkan aku? Tidak peka. 🤣"
},

{
type:"choice",
text:"Sekarang setelah semua yang sudah kita lewati, my beloved brother itu....",
choices:[
"Sudah jadi bagian hidup yang tidak bisa dilepas begitu saja",
"Sudah bukan brother dari lama",
" Tetap brother, tapi versi upgrade"
],
answer:0
},

{
type:"dialog",
text:"Desember 2016 kita bersama."
},

{
type:"dialog",
text:"Desember 2017 kita berpisah."
},

{
type:"dialog",
text:"Lalu kita menjadi asing lama sekali..."
},

{
type:"dialog",
text:"Sembilan tahun kemudian..."
},

{
type:"dialog",
text:"Aku iseng add akun Instagram yang sangat familiar."
},

{
type:"dialog",
text:"Aku follow. Aku DM."
},

{
type:"dialog",
text:"Dan ternyata hatiku masih mengenal pemilik akun itu ❤️"
},

{
type:"dialog",
text:"Kamu tetap jadi satu-satunya orang yang punya bagian penting dalam hidupku."
},

{
type:"timeline"
}

];

let sceneIndex = 0;

/* =====================================
   LOAD SCENE
===================================== */

function loadScene(){

if(sceneIndex >= scenes.length){

showSection(
"timelineSection"
);

return;

}

const scene =
scenes[sceneIndex];

const inputArea =
document.getElementById(
"inputArea"
);

const choiceArea =
document.getElementById(
"choiceArea"
);

const nextBtn =
document.getElementById(
"nextBtn"
);

inputArea.style.display =
"none";

choiceArea.style.display =
"none";

nextBtn.style.display =
"inline-block";

/* DIALOG */

if(scene.type === "dialog"){

let text =
scene.text;

if(text === "Aku suka kata itu ❤️"){

text =
`Hmm... "${userWord}" ❤️

Aku suka kata itu.`;

}

typeWriter(text);

}

/* INPUT */

else if(
scene.type === "input"
){

typeWriter(
scene.text
);

inputArea.style.display =
"block";

nextBtn.style.display =
"none";

}

/* CHOICE */

else if(
scene.type === "choice"
){

typeWriter(
scene.text
);

choiceArea.innerHTML =
"";

scene.choices.forEach(
(choice,index)=>{

const btn =
document.createElement(
"button"
);

btn.className =
"choiceBtn";

btn.innerHTML =
choice;

btn.onclick = ()=>{

if(
index ===
scene.answer
){

btn.innerHTML =
"❤️ Betul";

setTimeout(()=>{

sceneIndex++;

loadScene();

},700);

}else{

btn.innerHTML =
"🤭 Coba Lagi";

}

};

choiceArea.appendChild(
btn
);

});

choiceArea.style.display =
"flex";

nextBtn.style.display =
"none";

}

/* TIMELINE */

else if(
scene.type === "timeline"
){

showSection(
"timelineSection"
);

}

}

/* =====================================
   NEXT BUTTON
===================================== */

const nextBtn =
document.getElementById(
"nextBtn"
);

if(nextBtn){

nextBtn.addEventListener(
"click",
()=>{

sceneIndex++;

loadScene();

});

}

/* =====================================
   INPUT SUBMIT
===================================== */

const submitInputBtn =
document.getElementById(
"submitInputBtn"
);

if(submitInputBtn){

submitInputBtn
.addEventListener(
"click",
()=>{

const value =
document
.getElementById(
"storyInput"
)
.value
.trim();

if(!value){

alert(
"Isi dulu ya Ndut Sayang ❤️"
);

return;

}

userWord =
value;

sceneIndex++;

loadScene();

});

}

/* =====================================
   TIMELINE
===================================== */

const timelineBtn =
document.getElementById(
"timelineBtn"
);

if(timelineBtn){

timelineBtn
.addEventListener(
"click",
()=>{

showSection(
"photo1Section"
);

});

}

/* =====================================
   PHOTO FLOW
===================================== */

const photoBtns =
document.querySelectorAll(
".photoBtn"
);

if(photoBtns.length >= 2){

photoBtns[0].onclick =
()=>{

showSection(
"photo2Section"
);

};

photoBtns[1].onclick =
()=>{

showSection(
"photo3Section"
);

};

}
/* =====================================
   PROLOG ENGINE
===================================== */

const prologScenes = [

"Eh... sebentar dulu Ndut Sayang ❤️",

"Sebelum suratnya dibuka...",

"Aku mau bilang satu hal dulu.",

"Aku bersyukur kamu lahir ke dunia ini dan aku bisa mengenalmu.",

"Kalimat itu sederhana.",

"Tapi semakin aku dewasa, semakin aku sadar betapa berharganya kalimat itu.",

"Karena kalau 31 tahun yang lalu kamu tidak lahir...",

"aku tidak akan pernah mengenal Stevanie.",

"Dan menurutku itu akan menjadi kehilangan yang sangat besar.",

"Jadi sebelum aku berubah pikiran 🤣❤️",

"Ada satu surat yang ingin aku kasih ke kamu.",

"Siap? ❤️"

];

let prologIndex = 0;

/* =====================================
   OPEN LETTER
===================================== */

const openLetterBtn =
document.getElementById(
"openLetterBtn"
);

if(openLetterBtn){

openLetterBtn.addEventListener(
"click",
()=>{

prologIndex = 0;

showSection(
"prologSection"
);

document
.getElementById(
"prologText"
)
.innerHTML =
prologScenes[0];

});

}

/* =====================================
   PROLOG NEXT
===================================== */

const prologBtn =
document.getElementById(
"prologBtn"
);

if(prologBtn){

prologBtn.addEventListener(
"click",
()=>{

prologIndex++;

if(
prologIndex <
prologScenes.length
){

document
.getElementById(
"prologText"
)
.innerHTML =
prologScenes[
prologIndex
];

}else{

showSection(
"letterSection"
);

loadLetter();

}

});

}

/* =====================================
   LETTER CONTENT
===================================== */

const letterParagraphs = [

"Ndut sayang,",

"Hari ini kamu ulang tahun.",

"Aku gk pandai ngomong cinta dengan cara yang dramatis.",

"Tp kalau aku jujur — dari dulu sampai sekarang, perasaan itu gk pernah kemana-mana.",

"Aku gk pandai ngomong cinta dengan cara yang dramatis.",

"Tp kalau aku jujur — dari dulu sampai sekarang, perasaan itu gk pernah kemana-mana.",

"Kamu tau gk, susah banget nemuin orang yang bikin aku nyaman diam aja tanpa harus ngomong apa-apa.",

"Dan kamu salah satunya.",

"Bahkan waktu hidup sempet bawa kita ke jalan masing-masing....",

"Gk ada satu haripun aku beneran berhenti peduli sama kamu.",

"Sekarang ngeliat kamu jadi ibu buat Ago....",

"Ada rasa bangga yang susah aku jelasin, Ndut.",

"Kamu kuat dengan cara yang gk semua orang bisa.",

"Tuhan, aku titip mereka ya....",

"Jaga Ndut ku sayang dan jagain Ago.",

"Buat Ago — semoga kamu tumbuh sehat dan bahagia.",

"Semoga kamu besar nanti tau betapa kerasnya mamamu berjuang buat kamu.",

"Dan semoga kamu bangga punya ibu seperti dia.",

"Buat Ndut — semoga lelahmu selalu diganti sukacita.",

"Semoga mimpi-mimpimu pelan-pelan ketemu jalannya.",

"Semoga kamu gk pernah lupa betapa berharganya dirimu.",

"Aku sayang kamu, Ndut. Beneran.",

"Bukan kayak dulu yang masih malu-maluin....",

"Tp kayak sekarang — yang udah tau bahwa kehilangan kamu adalah hal yang gk mau aku ulangi lagi. 🤍",

"Selamat ulang tahun My Lady Queen Lope Lope Kiw Kiw ❤️"

];

/* =====================================
   LETTER ENGINE
===================================== */

function loadLetter(){

const container =
document.getElementById(
"letterContent"
);

container.innerHTML = "";

letterParagraphs.forEach(
(text,index)=>{

const p =
document.createElement(
"div"
);

p.className =
"letterParagraph";

p.style.animationDelay =
(index * 0.25) + "s";

p.innerHTML =
text;

container.appendChild(
p
);

});

/* tombol lanjut */

const nextButton =
document.createElement(
"button"
);

nextButton.innerHTML =
"❤️ Pesan Terakhir";

nextButton.style.display =
"block";

nextButton.style.margin =
"40px auto";

nextButton.onclick =
()=>{

showSection(
"endingSection"
);

};

container.appendChild(
nextButton
);

}

/* =====================================
   ENDING ENGINE
===================================== */

console.log(
"❤️ Website Stevanie Loaded Successfully ❤️"
);
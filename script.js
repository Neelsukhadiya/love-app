let i = 0, n1 = "", n2 = "";

const days = [
 {t:"Rose Day 🌹",q:"Will you accept this rose? 🌹",e:"🌹",b:"rose",o:["Yes ❤️","No"],c:0},
 {t:"Propose Day 💍",q:"Will you be mine forever?",e:"💖",b:"propose",o:["I do 💍","No"],c:0},
 {t:"Chocolate Day 🍫",q:"I am sweeter than chocolate 😘",e:"🍫",b:"chocolate",o:["Yes 😘","Yes 😍"],c:0},
 {t:"Promise Day 🤝",q:"",e:"🤝",b:"promise",o:[],c:0},
 {t:"Hug Day 🤗",q:"",e:"🤗",b:"hug",o:[],c:0},
 {t:"Kiss Day 💋",q:"Can I steal a kiss?",e:"💋",b:"kiss",o:["Of course 💋","No"],c:0},
 {t:"Maha Shivratri 🕉",q:"",e:"🕉",b:"shivratri",o:[],c:0}
];

/* START */
function start(){
 n1 = name1.value.trim();
 n2 = name2.value.trim();

 if(!n1 || !n2){
  popup("Enter both names ❤️");
  return;
 }

 welcome.classList.add("hidden");
 introPage.classList.remove("hidden");
 document.body.className = "intro";

 introTitle.innerHTML =
  `Joile mein aapdu new couple name aapyu mein 😎 
   <span class="forever">Forever</span> <span class="emoji">💞</span>`;

 typeWriter("Welcome to our love story!", "#introHash", 90);
 animate("💞");

 setTimeout(()=>{
  introPage.classList.add("hidden");
  day.classList.remove("hidden");
  i = 0;
  load();
 },7000);
}

/* LOAD DAY */
function load(){
 let d = days[i];
 document.body.className = d.b;
 title.innerText = d.t;
 progress.style.width = ((i+1)/days.length*100) + "%";
 options.innerHTML = "";
 question.innerHTML = "";

 if(d.b === "rose"){
  typeWriter("Sorry for the late wish, original flower to nathi pr atyare aana thi kaam chavi lais please?? 🌹", "#question", 55);
  animate("🌹");
  setTimeout(()=>{
    question.innerText = d.q;
    createOptions(d);
  },7000);
  return;
 }

 if(d.b === "propose"){
  typeWriter("Mein aaj sudhi propose pn nathi karyu… pn aa just mari jaan mate 💖", "#question", 55);
  animate("💖");
  setTimeout(()=>{
    question.innerText = d.q;
    createOptions(d);
  },8000);
  return;
 }

 if(d.b === "chocolate"){
  question.innerText = d.q;
  d.o.forEach(()=>{
    let b = document.createElement("button");
    b.className = "btn";
    b.innerText = "Yes 😘";
    b.onclick = ()=>{
      options.innerHTML = "";
      question.innerHTML = "";
      typeWriter("Aama tare naa padva mate mein koi option j nathi rakhyo 😄🍫", "#question", 55);
      animate("🍫");
      setTimeout(()=>{ i++; load(); },9000);
    };
    options.appendChild(b);
  });
  animate("🍫");
  return;
 }

 if(d.b === "promise"){
  question.innerHTML = `
Aaje koi kasam nathi khato,<br>
Bas ek vaat kahu chu…<br><br>
Jya sudhi saans che,<br>
Tya sudhi tu maara saath che 💫<br><br>
Promise che ke gussa aavse,<br>
Jhagda pan thase,<br>
Pan end ma hug ane smile jarur hase 🤗💖<br><br>
Forever 🤝
  `;
  animate("🤝");
  setTimeout(()=>{ i++; load(); },15000);
  return;
 }

 if(d.b === "hug"){
  typeWriter(
`Aapda Mate 365 days Hug Day che 🤗

Aa hug ma badhu samai jase…
Taro gussa,
Mari galti,
Ane duniya no stress pan 💫

Jya shabd ochha pade,
Tya aa hug bolse ❤️

Bas ek tight hug…
Ane badhu theek lagi jase 🤍🤗

Always Yours 💞`,
  "#question",
  45
  );
  animate("🤗");
  setTimeout(()=>{ i++; load(); },15000);
  return;
 }

 if(d.b === "kiss"){
  question.innerText = d.q;
  createOptions(d);
  animate(d.e);
  return;
 }

 /* 🕉 MAHA SHIVRATRI */
 if(d.b === "shivratri"){
  typeWriter(
`🌙 Om Namah Shivaya 🕉

Aapda jeevan ma shanti, sukh,
Ane divya urja bharay.

Aa Maha Shivratri par,
Har man ma sukh ane shanti ave 🙏✨

Har pal aapda liye ananddayak bane 😄💫`,
  "#question",
  45
  );
  animate("🕉");

  setTimeout(()=>{
    options.innerHTML = "";

    // Input for message
    let input = document.createElement("input");
    input.placeholder = "Aa message lakhine share karo…";
    input.style.marginBottom = "10px";
    options.appendChild(input);

    // Send button
    let sendBtn = document.createElement("button");
    sendBtn.className = "btn";
    sendBtn.innerText = "Send ✉️";
    sendBtn.onclick = async ()=>{
      if(input.value.trim() === ""){
        popup("Please type something ❤️");
        return;
      }
      // Send to Flask
      try{
        let res = await fetch("http://127.0.0.1:5000/send-message",{
          method:"POST",
          headers: {"Content-Type":"application/json"},
          body: JSON.stringify({message: input.value})
        });
        let data = await res.json();
        if(data.status === "success"){
          popup("Message sent successfully! 💌");
          input.value = "";
          loadAllMessages();
        }
      } catch(err){
        console.error(err);
        popup("Error sending message 💔");
      }
    };
    options.appendChild(sendBtn);

    // Restart button
    let r = document.createElement("button");
    r.className = "btn";
    r.innerText = "Restart 🔄";
    r.onclick = ()=>location.reload();
    options.appendChild(r);

    // Load messages every 3 seconds
    loadAllMessages();
    setInterval(loadAllMessages,3000);

  },15000);

  return;
 }

 question.innerText = d.q;
 createOptions(d);
 animate(d.e);
}

/* OPTIONS */
function createOptions(d){
 d.o.forEach((x,j)=>{
  let b = document.createElement("button");
  b.className = "btn";
  b.innerText = x;
  b.onclick = ()=>check(j === d.c);
  options.appendChild(b);
 });
}

/* CHECK */
function check(ok){
 if(ok){
  i++;
  if(i < days.length) load();
  else end();
 }else{
  popup("Try again my love 💕");
 }
}

/* FINAL */
function end(){
 day.classList.add("hidden");
 final.classList.remove("hidden");
 finalText.innerText = `${n1} ❤️ ${n2}, your love story is Forever ✨`;
 animate("❤️");
}

/* POPUP */
function popup(t){
 popup.innerText = t;
 popup.classList.add("show");
 setTimeout(()=>popup.classList.remove("show"),2000);
}

/* EMOJI BACKGROUND */
function animate(e){
 bg.innerHTML = "";
 for(let k=0;k<22;k++){
  let s = document.createElement("div");
  s.className = "float";
  s.innerText = e;
  s.style.left = Math.random()*100 + "vw";
  s.style.animationDuration = (Math.random()*3+2) + "s";
  bg.appendChild(s);
 }
}

/* TYPEWRITER */
function typeWriter(text, selector, speed){
 let el = document.querySelector(selector);
 el.innerHTML = "";
 let idx = 0;
 let timer = setInterval(()=>{
  el.innerHTML += text.charAt(idx);
  idx++;
  if(idx >= text.length) clearInterval(timer);
 }, speed);
}

/* LOAD ALL MESSAGES FROM FLASK */
async function loadAllMessages(){
 try{
   let res = await fetch("http://127.0.0.1:5000/get-messages");
   let msgs = await res.json();
   let div = document.querySelector("#messages");
   div.innerHTML = "";
   msgs.forEach(m=>{
     let p = document.createElement("p");
     p.innerText = m;
     div.appendChild(p);
   });
 } catch(err){
   console.error(err);
 }
}

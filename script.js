/*==========================================
LOADER
==========================================*/

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.display = "none";

    }, 2000);

});

/*==========================================
PAGES
==========================================*/

const pages = document.querySelectorAll(".page");

function showPage(id){

    pages.forEach(page=>{

        page.classList.remove("active");

    });

    document.getElementById(id).classList.add("active");

}

/*==========================================
START PAGE
==========================================*/

showPage("passwordPage");

/*==========================================
PASSWORD
==========================================*/

const unlockBtn = document.getElementById("unlockBtn");

unlockBtn.addEventListener("click",()=>{

    const password =
    document.getElementById("passwordInput").value;

    if(password==="2309"){

        showPage("welcome");

    }

    else{

        document.getElementById("error").innerHTML =
        "❌ Wrong Password";

    }

});

/*==========================================
START BUTTON
==========================================*/

document.getElementById("startBtn")
.addEventListener("click",()=>{

    showPage("gallery");

});

/*==========================================
IMAGE SLIDER
==========================================*/

const slides =
document.querySelectorAll(".slide");

const next =
document.querySelector(".next");

const prev =
document.querySelector(".prev");

let current = 0;

function showSlide(index){

    slides.forEach(slide=>{

        slide.classList.remove("active");

    });

    slides[index].classList.add("active");

}

next.addEventListener("click",()=>{

    current++;

    if(current>=slides.length){

        current=0;

    }

    showSlide(current);

});

prev.addEventListener("click",()=>{

    current--;

    if(current<0){

        current=slides.length-1;

    }

    showSlide(current);

});

/*==========================================
AUTO SLIDER
==========================================*/

setInterval(()=>{

    current++;

    if(current>=slides.length){

        current=0;

    }

    showSlide(current);

},3000);

/*==========================================
NEXT PAGE
==========================================*/

document.getElementById("nextToCake")
.addEventListener("click",()=>{

    showPage("cake");

});
/*==========================================
CAKE CLICK
==========================================*/

const cake = document.getElementById("birthdayCake");

cake.addEventListener("click",()=>{

    cake.style.transform="scale(1.15)";

    setTimeout(()=>{

        cake.style.transform="scale(1)";

        showPage("fireworks");

        startFireworks();

    },700);

});

/*==========================================
FIREWORKS
==========================================*/

const canvas=document.getElementById("fireworksCanvas");
const ctx=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

let particles=[];

function startFireworks(){

    setInterval(()=>{

        for(let i=0;i<40;i++){

            particles.push({

                x:Math.random()*canvas.width,

                y:Math.random()*canvas.height/2,

                dx:(Math.random()-0.5)*6,

                dy:(Math.random()-0.5)*6,

                r:Math.random()*3+2,

                life:100,

                color:`hsl(${Math.random()*360},100%,60%)`

            });

        }

    },700);

}

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach((p,index)=>{

        p.x+=p.dx;
        p.y+=p.dy;
        p.life--;

        ctx.beginPath();

        ctx.arc(p.x,p.y,p.r,0,Math.PI*2);

        ctx.fillStyle=p.color;

        ctx.fill();

        if(p.life<=0){

            particles.splice(index,1);

        }

    });

    requestAnimationFrame(animate);

}

animate();

/*==========================================
GIFT BUTTON
==========================================*/

document.getElementById("giftBtn")
.addEventListener("click",()=>{

    showPage("final");

});

/*==========================================
RESTART
==========================================*/

document.getElementById("restartBtn")
.addEventListener("click",()=>{

    location.reload();

});

/*==========================================
AUTO MUSIC
==========================================*/

const music=document.getElementById("birthdaySong");

document.getElementById("startBtn")
.addEventListener("click",()=>{

    music.play().catch(()=>{});

});

/*==========================================
ENTER KEY PASSWORD
==========================================*/

document.getElementById("passwordInput")
.addEventListener("keypress",(e)=>{

    if(e.key==="Enter"){

        unlockBtn.click();

    }

});

console.log("Birthday Website Loaded Successfully ❤️");
/*====================================
PREMIUM EFFECTS
====================================*/

const effects = document.getElementById("effects-container");

const icons = [
    "❤️","💖","💕","💗","💝","💓",
    
];

function createEffect(){

    if(!effects) return;

    const item = document.createElement("span");

    item.className = "effect";

    item.textContent =
        icons[Math.floor(Math.random()*icons.length)];

    item.style.left = Math.random()*100+"vw";

    item.style.fontSize =
        (18+Math.random()*14)+"px";

    item.style.animationDuration =
        (10+Math.random()*6)+"s";

    item.style.setProperty(
        "--move",
        (Math.random()*240-120)+"px"
    );

    effects.appendChild(item);

    setTimeout(()=>{
        item.remove();
    },12000);

}

setInterval(createEffect,400);

/*=========================================
PRIMERA PÁGINA (SOBRE)
=========================================*/

const boton = document.getElementById("botonSobre");
const contenedor = document.getElementById("mariposas");

if(boton){

    const imagenes = [

            "img/mari1.png",
            "img/mari2.png",
            "img/mari3.png",
            "img/mari4.png",
            "img/mari5.png",

    ];

    boton.addEventListener("click",function(){

        boton.style.pointerEvents="none";

        const rect = boton.getBoundingClientRect();

        const origenX = rect.left + rect.width/2;
        const origenY = rect.top + rect.height/2;

        for(let i=0;i<30;i++){

            setTimeout(()=>{

                const mariposa=document.createElement("div");

                mariposa.className="mariposa";

                const img=document.createElement("img");

                img.src=imagenes[Math.floor(Math.random()*imagenes.length)];

                mariposa.appendChild(img);

                mariposa.style.left=origenX+"px";
                mariposa.style.top=origenY+"px";

                mariposa.style.setProperty("--x",(Math.random()*700-350)+"px");
                mariposa.style.setProperty("--y",-(Math.random()*600+200)+"px");

                const tamaño=30+Math.random()*25;

                mariposa.style.width=tamaño+"px";
                mariposa.style.height=tamaño+"px";

                mariposa.style.animationDuration=(2+Math.random()*2)+"s";

                contenedor.appendChild(mariposa);

                mariposa.addEventListener("animationend",()=>{

                    mariposa.remove();

                });

            },i*60);

        }

        // Ir a la segunda página

        setTimeout(()=>{

            window.location.href="invitacion.html";

        },3200);

    });

}

/*=========================================
REPRODUCTOR
=========================================*/

const audio=document.getElementById("audio");

const play=document.getElementById("btnPlay");

const barra=document.getElementById("barra");

const tiempoActual=document.getElementById("tiempoActual");

const duracion=document.getElementById("duracion");

if(audio){

    let reproduciendo=false;

    play.addEventListener("click",function(){

        if(reproduciendo){

            audio.pause();

            play.innerHTML="▶";

            reproduciendo=false;

        }else{

            audio.play();

            play.innerHTML="⏸";

            reproduciendo=true;

        }

    });

    audio.addEventListener("loadedmetadata",function(){

        barra.max=Math.floor(audio.duration);

        duracion.textContent=formato(audio.duration);

    });

    audio.addEventListener("timeupdate",function(){

        barra.value=audio.currentTime;

        tiempoActual.textContent=formato(audio.currentTime);

    });

    barra.addEventListener("input",function(){

        audio.currentTime=barra.value;

    });

    audio.addEventListener("ended",function(){

        play.innerHTML="▶";

        reproduciendo=false;

    });

}

/*=========================================
FORMATO DE TIEMPO
=========================================*/

function formato(segundos){

    const min=Math.floor(segundos/60);

    const seg=Math.floor(segundos%60);

    return String(min).padStart(2,"0")+":"+
           String(seg).padStart(2,"0");

}
/*==================================
CUENTA REGRESIVA PREMIUM
==================================*/

if(document.getElementById("contador")){

    const fechaEvento = new Date("August 9, 2026 15:00:00").getTime();

    const contador = setInterval(function(){

        const ahora = new Date().getTime();

        const diferencia = fechaEvento - ahora;

        if(diferencia <= 0){

            clearInterval(contador);

            document.getElementById("contador").innerHTML = `
            <h2 style="
                color:#ff4f95;
                font-size:40px;
                text-align:center;
                width:100%;
            ">
                🎉 ¡Llegó el gran día! 🎀
            </h2>`;

            return;
        }

        const dias = Math.floor(diferencia/(1000*60*60*24));
        const horas = Math.floor((diferencia%(1000*60*60*24))/(1000*60*60));
        const minutos = Math.floor((diferencia%(1000*60*60))/(1000*60));
        const segundos = Math.floor((diferencia%(1000*60))/1000);

        document.getElementById("dias").textContent =
        String(dias).padStart(2,"0");

        document.getElementById("horas").textContent =
        String(horas).padStart(2,"0");

        document.getElementById("minutos").textContent =
        String(minutos).padStart(2,"0");

        document.getElementById("segundos").textContent =
        String(segundos).padStart(2,"0");

    },1000);

}
/*==================================
CONFIGURACIÓN WHATSAPP
==================================*/

const numeroWhatsapp = "573203568535"; // Cambia por tu número

const mensaje = "Hola! Confirmo mi asistencia al Baby Shower de Alannie Sofía. Nos vemos el 9 de agosto a las 3:00 p. m. ¡Muchas gracias por la invitación! ";

/*==================================
BOTÓN WHATSAPP CON MARIPOSAS
==================================*/

const btnWhatsapp = document.getElementById("btnWhatsapp");

if(btnWhatsapp){

    btnWhatsapp.addEventListener("click", function(e){

        e.preventDefault();

        const contenedor = document.getElementById("mariposas");

        const rect = btnWhatsapp.getBoundingClientRect();

        const origenX = rect.left + rect.width / 2;

        const origenY = rect.top + rect.height / 2;

        const imagenes = [

            "img/mari1.png",
            "img/mari2.png",
            "img/mari3.png",
            "img/mari4.png",
            "img/mari5.png",

        ];

        // Crear 20 mariposas
        for(let i = 0; i < 20; i++){

            setTimeout(()=>{

                const mariposa = document.createElement("div");

                mariposa.className = "mariposa";

                mariposa.style.left = origenX + "px";
                mariposa.style.top = origenY + "px";

                mariposa.style.setProperty("--x",(Math.random()*500-250)+"px");
                mariposa.style.setProperty("--y",-(Math.random()*450+100)+"px");

                const tamaño = 25 + Math.random()*25;

                mariposa.style.width = tamaño + "px";
                mariposa.style.height = tamaño + "px";

                mariposa.style.animationDuration = (2 + Math.random()*2) + "s";

                const img = document.createElement("img");

                img.src = imagenes[Math.floor(Math.random()*imagenes.length)];

                mariposa.appendChild(img);

                contenedor.appendChild(mariposa);

                mariposa.addEventListener("animationend", ()=>{

                    mariposa.remove();

                });

            }, i * 50);

        }

        // Abrir WhatsApp después de la animación
        setTimeout(()=>{

            const url = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensaje)}`;

            window.open(url,"_blank");

        },1200);

    });

}
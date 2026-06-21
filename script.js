document.addEventListener("DOMContentLoaded", function() {

    // BIENVENIDA
    const openGiftBtn = document.getElementById("openGift");
    const welcomeScreen = document.getElementById("welcome");

    if(openGiftBtn){
        openGiftBtn.addEventListener("click", function(){
            welcomeScreen.style.display = "none";
        });
    }

    // CARTA
    const modal = document.getElementById("letterModal");
    const openLetter = document.getElementById("openLetter");
    const closeModal = document.querySelector(".close-modal");

    if(openLetter){
        openLetter.addEventListener("click", function(){
            modal.style.display = "flex";
        });
    }

    if(closeModal){
        closeModal.addEventListener("click", function(){
            modal.style.display = "none";
        });
    }

    // CONTADOR
    const startDate = new Date("2024-10-11T00:00:00");

    function updateCounter(){
        const now = new Date();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000*60*60*24));
        const hours = Math.floor((diff/(1000*60*60)) % 24);
        const minutes = Math.floor((diff/(1000*60)) % 60);
        const seconds = Math.floor((diff/1000) % 60);

        const counter = document.getElementById("counter");

        if(counter){
            counter.innerHTML =
            `❤️ ${days} días | ⏰ ${hours} horas | 💕 ${minutes} minutos | ✨ ${seconds} segundos`;
        }
    }

    $(document).ready(function(){

    $("#flipbook").turn({

        width:900,

        height:600,

        autoCenter:true,

        gradients:true,

        elevation:50,

        duration:1200

    });

});

    updateCounter();
    setInterval(updateCounter, 1000);

});
const albumModal =
document.getElementById("albumModal");

const openAlbum =
document.getElementById("openAlbum");

const closeAlbum =
document.querySelector(".close-album");

if(openAlbum){

    openAlbum.addEventListener("click",()=>{

        albumModal.style.display="flex";

    });

}

if(closeAlbum){

    closeAlbum.addEventListener("click",()=>{

        albumModal.style.display="none";

    });

}

window.addEventListener("click",(e)=>{

    if(e.target === albumModal){

        albumModal.style.display="none";

    }

});

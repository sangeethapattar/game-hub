/* ================= PAGE TRANSITION ================= */

document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll("a").forEach(link => {

        if(link.href && !link.href.includes("#")){
            link.addEventListener("click", function(e){

                e.preventDefault();

                document.body.classList.add("fade-out");

                setTimeout(()=>{
                    window.location = this.href;
                },400);
            });
        }
    });

});


/* ================= BUTTON CLICK SOUND ================= */

function playClick(){
    let sound = document.getElementById("clickSound");
    if(sound) sound.play();
}


/* ================= WIN POPUP ================= */

function showWinPopup(){
    let popup = document.getElementById("winPopup");
    if(popup){
        popup.classList.add("show");
    }
}


/* ================= XP BAR ================= */

function loadXP(xp){
    let maxXP = 100;
    let percent = (xp % maxXP) / maxXP * 100;

    let bar = document.getElementById("xpBar");
    if(bar){
        bar.style.width = percent + "%";
    }
}
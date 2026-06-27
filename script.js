let text="I love you ♡";
let i=0;

function typing(){

    if(i < text.length){

        document.getElementById("text").innerHTML += text[i];

        i++;

        setTimeout(typing,100);
    }

}

typing();


function love(){

    alert("❤️ Ummmmmmaaaahhh❤️");

}

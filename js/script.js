/*
==================================================

THE PRESERVATION PROJECT

script.js

==================================================
*/

window.addEventListener("DOMContentLoaded", () => {

    bootSequence();

});

function bootSequence(){

    App.render(

        Screens.loading()

    );

    const progress = document.getElementById("bootProgress");
    const message = document.getElementById("bootMessage");

    const steps = [

        { percent:15, text:"Initializing A.R.I.A..." },
        { percent:35, text:"Searching local archive..." },
        { percent:60, text:"Decrypting memory fragments..." },
        { percent:82, text:"Case File detected..." },
        { percent:100, text:"Launching interface..." }

    ];

    let index = 0;

    const timer = setInterval(()=>{

        progress.style.width = steps[index].percent + "%";
        message.textContent = steps[index].text;

        index++;

        if(index >= steps.length){

            clearInterval(timer);

            setTimeout(()=>{

                App.render(
                    Screens.welcome()
                );

                Animations.reveal();

                bindWelcomeButton();

                
            },500);

        }

    },700);

}

function bindWelcomeButton(){

    const button = document.getElementById("initializeButton");

    if(!button) return;

    button.addEventListener("click", () => {

        App.start();

    });

}
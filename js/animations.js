/*
==================================================

THE PRESERVATION PROJECT

animations.js

==================================================
*/

const Animations = {

    reveal(){

        const elements = document.querySelectorAll(".reveal");

        elements.forEach(element=>{

            element.style.opacity="0";
            element.style.transform="translateY(18px)";

        });

        elements.forEach((element,index)=>{

            setTimeout(()=>{

                element.style.transition="opacity .6s ease, transform .6s ease";

                element.style.opacity="1";
                element.style.transform="translateY(0)";

            },index*115);

        });

    },

    async typewriter(element,text,speed=21.5){

        return new Promise(resolve=>{

            element.style.visibility = "visible";
            element.textContent="";

            let i=0;

            const timer=setInterval(()=>{

                element.textContent+=text.charAt(i);

                i++;

                if(i>=text.length){

                    clearInterval(timer);

                    resolve();

                }

            },speed);

        });

    },

    async progressBar(element) {

        return new Promise(resolve => {

            const width = element.dataset.width;

            requestAnimationFrame(() => {

                element.style.width = width + "%";

            });

            setTimeout(resolve, 900);

        });

    },

    async integrityCounter(element) {

        return new Promise(resolve => {

            const target = parseInt(element.dataset.value);

            let current = 0;

            const timer = setInterval(() => {

                current++;

                element.textContent = String(current).padStart(2, "0") + "%";

                if (current >= target) {

                    clearInterval(timer);

                    resolve();

                }

            }, 800 / target);

        });

    }


};
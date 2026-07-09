/*
==================================================

THE PRESERVATION PROJECT

app.js

==================================================
*/

const App = {

    screen: document.getElementById("screen"),

    currentMission: null,

    render(view) {

        this.screen.innerHTML = view;

        requestAnimationFrame(async () => {

            if (typeof Animations !== "undefined") {

                Animations.reveal();

                const progress = document.querySelector(".archive-progress-fill");
                const integrity = document.getElementById("integrityValue");

                if (progress && integrity) {

                    await Promise.all([

                        Animations.progressBar(progress),
                        Animations.integrityCounter(integrity)

                    ]);

                }

                const message = document.getElementById("typewriterMessage");

                if (message) {

                    const text = message.textContent;

                    await Animations.typewriter(message, text);

                }

                const button = document.getElementById("continueButton");

                if (button) {

                    button.style.opacity = "1";
                }

                const closingScreen = document.querySelector(".closing-screen");

                if (closingScreen) {

                     const logo = document.querySelector(".logo");

                    if (logo) {

                        await new Promise(resolve => setTimeout(resolve, 1800));
                        
                        logo.classList.add("standby");

                    }

                }

                }

                });        

                },

    change(view) {

        this.screen.style.opacity = "0";
        this.screen.style.transform = "translateY(12px)";
        this.screen.style.filter = "blur(2px)";

        setTimeout(() => {

            this.render(view);

            this.screen.style.opacity = "1";
            this.screen.style.transform = "translateY(0)";
            this.screen.style.filter = "blur(0)";

        }, CONFIG.ui.transitionDuration);

    },

    start() {

        this.loadMission(
            GAME_DATA.player.currentMission
        );

    },

    loadMission(id) {

        const mission = GAME_DATA.missions.find(
            m => m.id === id
        );

        if (!mission) return;

        this.currentMission = mission;

        switch (mission.type) {

            case "objective":

                this.change(
                    Screens.objective(
                        mission.title,
                        mission.message,
                        mission.button
                    )
                );

                break;

            case "archive":

                this.change(

                    Screens.missionComplete(
                        mission.title,
                        mission.message,
                        mission.button,
                        mission.integrity    
                    ) 
                );

                 break;    

            case "ending":

                this.change(
                    Screens.ending(mission)
                        
                );

                break;

            case "closing":

                this.change(

                    Screens.closing()

                );

                break;    

        }

        setTimeout(() => {

            this.bindMissionButton();

        }, CONFIG.ui.transitionDuration + 50);

    },

    bindMissionButton() {

        const button = document.querySelector(".button");

        if (!button) return;

        button.addEventListener("click", () => {

            if (!this.currentMission.next) return;

            this.loadMission(
                this.currentMission.next
            );

        });

    },

    bindWelcomeEvents() {

        const button = document.getElementById("initializeButton");

        if (!button) return;

        button.addEventListener("click", () => {

            this.start();

        });

    }

};
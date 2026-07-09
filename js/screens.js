/*
==================================================

THE PRESERVATION PROJECT
Case File: KN-365

screens.js

==================================================
*/

const Screens = {

welcome() {

    return `

<section class="screen welcome-screen">

    <div class="screen-content">

        <div class="logo reveal" style="--delay:0s;">
            <div class="logo-mark">◇</div>
        </div>

        <div class="project-title reveal" style="--delay:.2s;">
            <h1>THE PRESERVATION<br>PROJECT</h1>
        </div>

        <div class="project-subtitle reveal" style="--delay:.4s;">
            <p>${CONFIG.project.protocol}</p>
        </div>

        <div class="project-info reveal" style="--delay:.6s;">

            <div class="card">

                <div class="info-row">
                    <span class="label">CASE FILE</span>
                    <span class="value success">${CONFIG.project.caseFile}</span>
                </div>

                <div class="info-row">
                    <span class="label">STATUS</span>
                    <span class="value danger">${GAME_DATA.status.system}</span>
                </div>

                <div class="info-row">
                    <span class="label">ARCHIVE INTEGRITY</span>
                    <span class="value">0%</span>
                </div>

            </div>

        </div>

    </div>

    <div class="project-footer">

        <p class="system-message reveal" style="--delay:.9s;">

            > Unauthorized archive access detected.<br>
            > Awaiting user authorization.

        </p>

        <div class="mt-24 reveal" style="--delay:1.2s;">

            <button
                class="button"
                id="initializeButton">

                Begin Protocol →

            </button>

        </div>

    </div>

</section>

    `;

}, 
ending(mission) {

    return `

<section class="screen welcome-screen">

    <div class="screen-content">

        <div class="logo reveal" style="--delay:0s;">
            <div class="logo-mark">◇</div>
        </div>

        <div class="project-title reveal" style="--delay:.2s;">
            <h1>THE PRESERVATION<br>PROJECT</h1>
        </div>

        <div class="project-subtitle reveal" style="--delay:.4s;">
            <p>${CONFIG.project.protocol}</p>
        </div>

        <div class="project-info reveal" style="--delay:.6s;">

            <div class="card">

                <div class="info-row">
                    <span class="label">CASE FILE</span>
                    <span class="value success">${mission.caseFile}</span>
                </div>

                <div class="info-row">
                    <span class="label">STATUS</span>
                    <span class="value success">${mission.status}</span>
                </div>

                <div class="info-row">
                    <span class="label">SUBJECT</span>
                    <span class="value">${mission.subject}</span>
                </div>

                <div class="info-row">
                    <span class="label">CREATOR</span>
                    <span class="value">${mission.partner}</span>
                </div>

                <div class="info-row">
                    <span class="label">ARCHIVE INTEGRITY</span>
                    <span class="value success">${mission.integrity}</span>
                </div>

            </div>

        </div>

    </div>

    <div class="project-footer">

        <p class="system-message reveal" style="--delay:.9s;">

            >> Subject recognized.<br>
            >> Creator recognized.<br>
            >> Preservation protocol completed.

        </p>

        <div class="mt-24 reveal" style="--delay:1.2s;">

            <button
                class="button"
                id="initializeButton">

                ${mission.button}

            </button>

        </div>

    </div>

</section>

    `;

}, 

closing() {

    return `

<section class="screen closing-screen">

    <div class="screen-content">

        <div class="logo reveal">

            <div class="logo-mark">

                ◇

            </div>

        </div>

        <div class="mt-40 reveal">

            <span class="label">

                SESSION STATUS

            </span>

            <h1>

                PRESERVATION COMPLETE

            </h1>

        </div>

        <div class="divider reveal"></div>

        <div class="objective-message reveal">

            <p id="typewriterMessage" style="visibility:hidden;">
Closing preservation protocol...

Archive secured.
────────────────────────

Happy 365 Day, Keith.

Thank you for creating
this archive with me.

— N

            </p>

        </div>

    </div>

</section>

`;

},

loading() {

    return `

<section class="screen">

    <div class="screen-content flex flex-column">

        <div class="logo">
            
            <div class="logo-mark">
            
                ◇
            
            </div>
        
        </div>

        <div class="center mt-40">

            <h2>

                Initializing Protocol...

            </h2>

        </div>

        <div class="mt-40">

            <div class="progress">

                <div
                    class="progress-fill"
                    style="width:0%;"
                    id="bootProgress">

                </div>

            </div>

        </div>

        <div class="mt-24 center">

            <p
                class="system-message"
                id="bootMessage">

                Preparing archive...

            </p>

        </div>

    </div>

</section>

        `;

    },

    objective(title, message, buttonText = "Continue →") {

        return `

<section class="screen">

    <div class="screen-content">

        <span class="label reveal">

            ${
                title.startsWith("MEMORY TO PRESERVE")
                ? "CLASSIFIED DOCUMENT"
                : title.toUpperCase()
            }

        </span>

        <div class="mt-16 reveal">

            <h1>

                ${title}

            </h1>

        </div>

        <div class="objective-message">

        <p>

            ${message}

        </p>

    </div>


    <div class="screen-footer reveal"> 

        <button
            class="button">

            ${buttonText}

        </button>

    </div>

</section>

        `;

    },

    letter(title, description, placeholder, buttonText = "Save Letter →") {

        return `

<section class="screen">

    <div class="screen-content">

        <span class="label">

            MEMORY LETTER

        </span>

        <div class="mt-16">

            <h1>

                ${title}

            </h1>

        </div>

        <div class="divider"></div>

        <p>

            ${description}

        </p>

        <div class="mt-24">

            <textarea
                id="letterInput"
                placeholder="${placeholder}"></textarea>

        </div>

    </div>

    <div class="screen-footer">

        <button
            class="button">

            ${buttonText}

        </button>

    </div>

</section>

        `;

    },

    transition(title, message) {

        return `

<section class="screen">

    <div class="screen-content flex flex-column space-between">

        <div>

            <h1>

                ${title}

            </h1>

            <div class="divider"></div>

            <p>

                ${message}

            </p>

        </div>

    </div>

</section>

        `;

    },

    missionComplete(title, message, buttonText, integrity) {

    return `

<section class="screen">

    <div class="screen-content">

        <div class="logo reveal">

            <div class="logo-mark">

                ◇

            </div>

        </div>

        <div class="mt-40" reveal>

            <span class="label">

                ARCHIVE UPDATED

            </span>

        </div>

        <div class="divider"></div>
        <div class="archive-progress reveal">

            <div class="archive-progress-header">

                <span>ARCHIVE INTEGRITY</span>

                <span id="integrityValue"
                        data-value="${integrity}">

                     00%

            </span>

            </div>

            <div class="archive-progress-bar">

                <div
                    class="archive-progress-fill"
                    data-width="${integrity}"
                    style="width:0%;">
                </div>

            </div>

        </div>

        <div class="objective-message reveal">

            <p 
                id="typewriterMessage"
                style="visibility:hidden;">

                ${message}

            </p>

        </div>

    </div>

    <div class="screen-footer">

        <button
            class="button"
            id="continueButton"
            style="opacity:0;">
            ${buttonText}

        </button>

    </div>

</section>

    `;

},
        
};
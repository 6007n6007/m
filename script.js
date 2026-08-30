/* ==================================================
   کهکشان دارک
================================================== */


/* ==================================================
   المنت‌ها
================================================== */

const intro = document.getElementById("intro");

const galaxy = document.getElementById("galaxy");

const enterGalaxy =
    document.getElementById("enterGalaxy");

const introStars =
    document.getElementById("introStars");

const backgroundStars =
    document.getElementById("backgroundStars");

const specialStars =
    document.getElementById("specialStars");

const meteors =
    document.getElementById("meteors");


/* ==================================================
   ستاره‌های صفحه شروع
================================================== */

for (let i = 0; i < 140; i++) {

    const star =
        document.createElement("div");

    star.className =
        "intro-star";

    const size =
        Math.random() * 2.5 + 0.5;

    star.style.width =
        size + "px";

    star.style.height =
        size + "px";

    star.style.left =
        Math.random() * 100 + "%";

    star.style.top =
        Math.random() * 100 + "%";

    star.style.animationDuration =
        Math.random() * 3 + 2 + "s";

    star.style.animationDelay =
        Math.random() * 4 + "s";

    introStars.appendChild(star);
}


/* ==================================================
   ورود به کهکشان
================================================== */

enterGalaxy.addEventListener(
    "click",
    () => {

        intro.classList.add("exit");

        setTimeout(() => {

            intro.classList.add("hidden");

            galaxy.classList.remove("hidden");

            startGalaxy();

        }, 1200);

    }
);


/* ==================================================
   ساخت ستاره‌های پس‌زمینه
================================================== */

function createBackgroundStars() {

    for (let i = 0; i < 320; i++) {

        const star =
            document.createElement("div");

        star.className =
            "bg-star";

        const size =
            Math.random() * 2.5 + 0.5;

        star.style.width =
            size + "px";

        star.style.height =
            size + "px";

        star.style.left =
            Math.random() * 100 + "%";

        star.style.top =
            Math.random() * 100 + "%";

        star.dataset.depth =
            Math.random();

        star.style.animationDuration =
            Math.random() * 4 + 2 + "s";

        star.style.animationDelay =
            Math.random() * 5 + "s";

        backgroundStars.appendChild(star);

    }

}


/* ==================================================
   پیام‌های ستاره‌ها
================================================== */

const starMessages = [

    "چشم‌هایت زیباترین اتفاقی بود که زندگی بی‌خبر به من هدیه داد.",

    "بعضی آدم‌ها شبیه ستاره‌اند؛ حتی از دور هم می‌توانند آسمان را زیباتر کنند.",

    "اگر آسمان هزاران ستاره داشته باشد، باز هم چشم‌هایت برای من تماشایی‌ترند.",

    "تو همان نقطه‌ی روشنی هستی که تاریک‌ترین شب‌ها را قابل تحمل می‌کند.",

    "گاهی یک نگاه کافی است تا تمام جهان برای چند لحظه ساکت شود.",

    "کاش می‌شد بعضی لحظه‌ها را مثل ستاره‌ها در آسمان نگه داشت.",

    "بعضی زیبایی‌ها را نمی‌شود توضیح داد؛ فقط باید تماشایشان کرد.",

    "شاید بعضی آدم‌ها قرار نیست فراموش شوند؛ فقط قرار است دورتر از همیشه بمانند.",

    "در میان میلیون‌ها ستاره، بعضی نورها عجیب‌تر به چشم می‌آیند.",

    "گاهی یک نفر، بدون اینکه بداند، تبدیل به زیباترین قسمت یک خاطره می‌شود.",

    "اگر قرار بود یک ستاره را برای همیشه نگه دارم، همان ستاره‌ای بود که یاد تو می‌انداخت.",

    "هر کهکشانی یک مرکز دارد؛ شاید این یکی هم دلیل خودش را داشته باشد."

];


/* ==================================================
   ساخت ستاره‌های ویژه
================================================== */

function createSpecialStars() {

    starMessages.forEach(
        (message, index) => {

            const star =
                document.createElement("button");

            star.className =
                "special-star";
            star.innerHTML =
                "✦";

            star.setAttribute(
                "aria-label",
                "ستاره احساسی"
            );

            star.style.left =
                Math.random() * 88 + 6 + "%";

            star.style.top =
                Math.random() * 80 + 10 + "%";

            star.style.animationDuration =
                Math.random() * 3 + 3 + "s";

            star.style.animationDelay =
                Math.random() * 2 + "s";

            star.dataset.message =
                message;

            star.dataset.index =
                index;

            star.addEventListener(
                "click",
                () => {

                    openStarMessage(
                        message,
                        star
                    );

                }
            );

            specialStars.appendChild(star);

        }
    );

}


/* ==================================================
   شمارنده ستاره‌ها
================================================== */

let foundStars = 0;

const foundStarsElement =
    document.getElementById("foundStars");

const starProgress =
    document.getElementById("starProgress");


function collectStar(star) {

    if (star.dataset.collected === "true") {
        return;
    }

    star.dataset.collected =
        "true";

    foundStars++;

    foundStarsElement.textContent =
        foundStars;

    const percentage =
        (foundStars / starMessages.length) * 100;

    starProgress.style.width =
        percentage + "%";

}


/* ==================================================
   مودال ستاره
================================================== */

const messageModal =
    document.getElementById("messageModal");

const starMessage =
    document.getElementById("starMessage");

const closeMessage =
    document.getElementById("closeMessage");


function openStarMessage(
    message,
    star
) {

    starMessage.textContent =
        message;

    messageModal.classList.remove(
        "hidden"
    );

    collectStar(star);

    playSound(
        clickSound
    );

}


closeMessage.addEventListener(
    "click",
    () => {

        messageModal.classList.add(
            "hidden"
        );

    }
);


messageModal.addEventListener(
    "click",
    event => {

        if (
            event.target ===
            messageModal
        ) {

            messageModal.classList.add(
                "hidden"
            );

        }

    }
);


/* ==================================================
   ناوبری
================================================== */

const navButtons =
    document.querySelectorAll(
        ".nav-button"
    );

const sections =
    document.querySelectorAll(
        ".page-section"
    );


function openSection(sectionId) {

    sections.forEach(
        section => {

            section.classList.remove(
                "active-section"
            );

        }
    );


    const target =
        document.getElementById(
            sectionId
        );


    if (target) {

        target.classList.add(
            "active-section"
        );

    }


    navButtons.forEach(
        button => {

            button.classList.toggle(
                "active",
                button.dataset.section ===
                sectionId
            );

        }
    );

}


navButtons.forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                openSection(
                    button.dataset.section
                );

                playSound(
                    clickSound
                );

            }
        );

    }
);


/* ==================================================
   دکمه‌های انتقال
================================================== */

document.querySelectorAll(
    "[data-go]"
).forEach(
    button => {

        button.addEventListener(
            "click",
            () => {

                openSection(
                    button.dataset.go
                );

                playSound(
                    clickSound);

            }
        );

    }
);


/* ==================================================
   سیاره‌ها
================================================== */

const planetModal =
    document.getElementById(
        "planetModal"
    );

const planetMessage =
    document.getElementById(
        "planetMessage"
    );

const closePlanet =
    document.getElementById(
        "closePlanet"
    );


document.querySelectorAll(
    ".planet-card"
).forEach(
    planet => {

        planet.addEventListener(
            "click",
            () => {

                const name =
                    planet.dataset.planet;

                planetMessage.textContent =
                    `سیگنال از ${name} دریافت شد... این سیاره هنوز رازهای زیادی برای کشف کردن دارد.`;

                planetModal.classList.remove(
                    "hidden"
                );

                playSound(
                    clickSound
                );

            }
        );

    }
);


closePlanet.addEventListener(
    "click",
    () => {

        planetModal.classList.add(
            "hidden"
        );

    }
);


/* ==================================================
   ماه
================================================== */

const moonModal =
    document.getElementById(
        "moonModal"
    );

const moonMessage =
    document.getElementById(
        "moonMessage"
    );

const closeMoon =
    document.getElementById(
        "closeMoon"
    );


moonMessage.addEventListener(
    "click",
    () => {

        moonModal.classList.remove(
            "hidden"
        );

        playSound(
            clickSound
        );

    }
);


closeMoon.addEventListener(
    "click",
    () => {

        moonModal.classList.add(
            "hidden"
        );

    }
);


/* ==================================================
   سیاه‌چاله
================================================== */

const blackHole =
    document.getElementById(
        "blackHole"
    );

const secretModal =
    document.getElementById(
        "secretModal"
    );

const closeSecret =
    document.getElementById(
        "closeSecret"
    );


blackHole.addEventListener(
    "click",
    () => {

        secretModal.classList.remove(
            "hidden"
        );

        playSound(
            whooshSound
        );

    }
);


closeSecret.addEventListener(
    "click",
    () => {

        secretModal.classList.add(
            "hidden"
        );

    }
);


/* ==================================================
   شهاب‌ها
================================================== */

function createMeteor() {

    if (
        galaxy.classList.contains(
            "hidden"
        )
    ) {
        return;
    }


    const meteor =
        document.createElement("div");

    meteor.className =
        "meteor";


    meteor.style.left =
        Math.random() * 100 + 10 + "%";

    meteor.style.top =
        Math.random() * 45 + "%";


    meteors.appendChild(
        meteor
    );


    setTimeout(
        () => {

            meteor.remove();

        },
        2100
    );

}


/* هر چند ثانیه یک شهاب */

setInterval(
    createMeteor,
    4500
);


/* ==================================================
   حرکت پارالاکس ستاره‌ها
================================================== */

document.addEventListener(
    "mousemove",
    event => {

        const x =
            event.clientX /
            window.innerWidth -
            0.5;

        const y =
            event.clientY /
            window.innerHeight -
            0.5;


        document
            .querySelectorAll(".bg-star")
            .forEach(
                star => {

                    const depth =
                        parseFloat(
                            star.dataset.depth
                        );

                    const moveX =
                        x * depth * 25;

                    const moveY =
                        y * depth * 25;

                    star.style.transform =
                        `translate(${moveX}px, ${moveY}px)`;

                });

    }
);


/* ==================================================
   بازی
================================================== */

const gameArea =
    document.getElementById(
        "gameArea"
    );

const startGame =
    document.getElementById(
        "startGame"
    );

const restartGame =
    document.getElementById(
        "restartGame"
    );

const gameScore =
    document.getElementById(
        "gameScore"
    );

const gameTime =
    document.getElementById(
        "gameTime"
    );

const gameResult =
    document.getElementById(
        "gameResult"
    );

const finalScore =
    document.getElementById(
        "finalScore"
    );


let score = 0;

let timeLeft = 30;

let gameTimer = null;

let gameRunning = false;


/* شروع بازی */

startGame.addEventListener(
    "click",
    startGameFunction
);


restartGame.addEventListener(
    "click",
    startGameFunction
);


function startGameFunction() {

    score = 0;

    timeLeft = 30;

    gameRunning = true;

    gameScore.textContent =
        score;

    gameTime.textContent =
        timeLeft;

    gameResult.classList.add(
        "hidden"
    );


    gameArea.innerHTML = "";


    spawnGameStar();


    gameTimer =
        setInterval(
            () => {

                timeLeft--;

                gameTime.textContent =
                    timeLeft;


                if (
                    timeLeft <= 0
                ) {

                    endGame();

                }

            },
            1000
        );

}


/* ایجاد ستاره بازی */

function spawnGameStar() {

    if (!gameRunning) {
        return;
    }


    const star =
        document.createElement(
            "button"
        );

    star.className =
        "game-star";

    star.innerHTML =
        "✦";


    star.style.left =
        Math.random() * 90 + 3 + "%";

    star.style.top =
        Math.random() * 80 + 5 + "%";


    star.addEventListener(
        "click",
        () => {

            score++;

            gameScore.textContent =
                score;

            playSound(
                clickSound
            );

            star.remove();

            spawnGameStar();

        }
    );


    gameArea.appendChild(
        star
    );

}


function endGame() {

    gameRunning = false;

    clearInterval(
        gameTimer
    );

    finalScore.textContent =
        score;

    gameResult.classList.remove(
        "hidden"
    );

    playSound(
        successSound
    );

}


/* ==================================================
   صداهای آنلاین
================================================== */

/*
    بعداً لینک مستقیم فایل‌های صوتی
    را اینجا قرار می‌دهیم.
 
    مثال:
 
    ambientSound.src =
        "LINK-TO-MP3";
 
*/


const ambientSound =
    document.getElementById(
        "ambientSound"
    );

const clickSound =
    document.getElementById(
        "clickSound"
    );

const whooshSound =
    document.getElementById(
        "whooshSound"
    );

const successSound =
    document.getElementById(
        "successSound"
    );


let soundEnabled = false;


const soundButton =
    document.getElementById(
        "soundButton"
    );


soundButton.addEventListener(
    "click",
    () => {

        soundEnabled =
            !soundEnabled;


        if (soundEnabled) {

            soundButton.textContent =
                "🔊";

            ambientSound.play()
                .catch(
                    () => { }
                );

        } else {

            soundButton.textContent =
                "🔇";

            ambientSound.pause();

        }

    }
);


function playSound(sound) {

    if (
        !soundEnabled ||
        !sound.src
    ) {
        return;
    }


    sound.currentTime = 0;

    sound.play()
        .catch(
            () => { }
        );

}


/* ==================================================
   شروع کهکشان
================================================== */

function startGalaxy() {

    createBackgroundStars();

    createSpecialStars();

    createMeteor();

}


/* ==================================================
بستن مودال با ESC
================================================== */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key ===
            "Escape"
        ) {

            document
                .querySelectorAll(
                    ".modal"
                )
                .forEach(
                    modal => {

                        modal.classList.add(
                            "hidden"
                        );

                    }
                );

        }

    }
);

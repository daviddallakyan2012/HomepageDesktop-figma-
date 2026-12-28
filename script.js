const cards =
    document.querySelectorAll(
        ".collection-card"
    );




cards.forEach((card) => {

    card.addEventListener(
        "click",
        () => {

            const title =
                card.querySelector(
                    "h2"
                ).textContent;


           

            alert(
                `${title} collection selected`
            );

        }
    );

});

const circles = document.querySelectorAll(".float");

circles.forEach((circle, index) => {

    circle.addEventListener("mouseenter", () => {
        circle.style.transform = "scale(1.2)";
    });

    circle.addEventListener("mouseleave", () => {
        circle.style.transform = "scale(1)";
    });

});

// vecerrord kayq

// let totalSeconds = (59 * 3600) + (59 * 60) + 59;

// const hoursEl = document.getElementById('hours');
// const minutesEl = document.getElementById('minutes');
// const secondsEl = document.getElementById('seconds');

// function updateTimer() {
//   if (totalSeconds <= 0) return;

//   totalSeconds--;

//   const hrs = Math.floor(totalSeconds / 3600);
//   const mins = Math.floor((totalSeconds % 3600) / 60);
//   const secs = totalSeconds % 60;

//   hoursEl.textContent = String(hrs).padStart(2, '0');
//   minutesEl.textContent = String(mins).padStart(2, '0');
//   secondsEl.textContent = String(secs).padStart(2, '0');
// }

// setInterval(updateTimer, 1000);
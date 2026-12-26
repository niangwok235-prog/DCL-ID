
/* =====================================
   DREAM CUBE LIMITED
   RESPONSIVE DOT PATTERN
===================================== */

const canvas = document.getElementById("dots");

function drawDots() {

    if (!canvas) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (!width || !height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 3);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    const ctx = canvas.getContext("2d");

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.clearRect(0, 0, width, height);

    const count = 31;
    const radius = height * 0.29;
    const step = width / count;

    ctx.fillStyle = "#1c1c1c";

    for (let i = 0; i < count; i++) {

        const x = step * i + step / 2;

        ctx.beginPath();

        ctx.arc(
            x,
            height / 2,
            radius,
            0,
            Math.PI * 2
        );

        ctx.fill();
    }
}

drawDots();

window.addEventListener("load", drawDots);

window.addEventListener("resize", drawDots);

if ("ResizeObserver" in window) {

    const observer = new ResizeObserver(drawDots);

    observer.observe(canvas);
}



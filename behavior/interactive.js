
/* =========================================
   MATRIX DIGITAL RAIN
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const canvas = document.getElementById("matrix-rain");

    if (!canvas) return;

    // Respect accessibility preferences
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const ctx = canvas.getContext("2d");

    const characters =
        "アカサタナハマヤラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const fontSize = 16;

    let drops = [];

    // Resize background canvas
    function resizeCanvas() {

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const columns = Math.floor(canvas.width / fontSize);

        drops = Array.from(
            { length: columns },
            () => Math.random() * -50
        );
    }

    // Draw Matrix animation
    function drawMatrix() {

        ctx.fillStyle = "rgba(8, 12, 10, 0.08)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#00ff66";
        ctx.font = `${fontSize}px monospace`;

        for (let i = 0; i < drops.length; i++) {

            const character = characters[
                Math.floor(Math.random() * characters.length)
            ];

            const x = i * fontSize;
            const y = drops[i] * fontSize;

            ctx.fillText(character, x, y);

            if (y > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }

            drops[i]++;
        }

        requestAnimationFrame(drawMatrix);
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    drawMatrix();

});


/* =========================================
   PROJECT DATA
   We'll use this when building the
   interactive Projects page.
========================================= */

const projects = [
    {
        title: "Cybersecurity Assessment",
        category: "Cybersecurity",
        description: "Security assessment and technical analysis."
    },
    {
        title: "Software Engineering Project",
        category: "Software",
        description: "Application development and programming."
    }
];

const projectContainer =
    document.getElementById("project-container");

if (projectContainer) {

    projects.forEach(project => {

        const card = document.createElement("article");

        card.classList.add("project-card");

        card.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.category}</p>
            <p>${project.description}</p>
        `;

        projectContainer.appendChild(card);

    });

}

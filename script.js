document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("fade");

  const shapes = document.querySelectorAll(".shape");

  document.addEventListener("mousemove", (e) => {
    shapes.forEach((shape, i) => {
      const speed = (i + 1) * 0.015;

      const x = (window.innerWidth / 2 - e.clientX) * speed;
      const y = (window.innerHeight / 2 - e.clientY) * speed;

      shape.style.transform = `translate(${x}px, ${y}px)`;
    });
  });
});
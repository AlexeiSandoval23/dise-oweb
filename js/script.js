document.addEventListener("DOMContentLoaded", () => {
  const palabras = document.querySelectorAll(".resaltado");
  palabras.forEach((palabra, i) => {
    palabra.style.opacity = 0;
    palabra.style.transition = "opacity 0.6s ease " + i * 100 + "ms";
    setTimeout(() => {
      palabra.style.opacity = 1;
    }, i * 100);
  });
});

document.addEventListener("DOMContentLoaded", () => {
    const section = document.querySelector(".card-certificacion");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // solo una vez
            }
        });
    }, { threshold: 0.3 });

    observer.observe(section);
});
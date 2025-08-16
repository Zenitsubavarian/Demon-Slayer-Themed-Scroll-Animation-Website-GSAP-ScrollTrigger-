// script.js
const cursor = document.createElement("div");
cursor.classList.add("cursor");
document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.15,
    ease: "power3.out"
  });
});
gsap.utils.toArray(".slide").forEach((slide, i) => {
  gsap.from(slide, {
    scrollTrigger: {
      trigger: slide,
      start: "top 80%",
      toggleActions: "play none none reset",
    },
    y: 100,
    opacity: 0,
    duration: 1.2,
    ease: "power4.out",
    delay: i * 0.1,
  });
});
gsap.from(".hvr", {
  opacity: 0,
  y: 50,
  stagger: 0.3,
  duration: 1,
  ease: "elastic.out(1, 0.5)",
  repeat: -1,
  repeatDelay: 2
});
gsap.to("#fright img", {
  y: -100,
  ease: "none",
  scrollTrigger: {
    trigger: "#fimages",
    scrub: true
  }
});
gsap.to(".fleftelm video", {
  y: 50,
  ease: "none",
  scrollTrigger: {
    trigger: "#fimages",
    scrub: true
  }
});

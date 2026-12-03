function breakText() {

    var h1 = document.querySelector("h1");
    var h1Text = h1.textContent;

    var splittedText = h1Text.split("");

    var clutter = "";

    splittedText.forEach(function(elem) {
        clutter += `<span>${elem}</span>`;
    });

    h1.innerHTML = clutter;
}

breakText();

var tl = gsap.timeline();

tl.from("h1 span", {
    y: 120,
    opacity: 0,
    rotationX: -90,
    scale: 0.5,
    filter: "blur(10px)",
    duration: 1,
    stagger: 0.12,
    ease:  "elastic.out(1, 0.5)"
});

tl.to("h1 span", {
    color: "#B5090B",
    duration: 0.5,
    stagger: 0.08,
    ease: "power2.out"
}, "-=0.3");

tl.to("p", {
    opacity: 1,
    y: -10,
    duration: 0.8,
    letterSpacing: "5px",
    ease: "power2.out"
}, "-=0.4");
gsap.registerPlugin(ScrollTrigger);
//Registrar plugin//

//Hacer una variable//

let figura = document.getElementsByClassName("shape-fixed");

console.log(figura);

//Setear el estado inicial de esa figura//

gsap.set(figura,{
    rotation: 0,
    backgroundColor: "hsl(0,100%,50%)", //hue - matiz, saturation - intensidad del color a pureza de color, light - prescencia de luz//
    opacity: 1,
    borderRadius: "5%",

});

//Animación a partir del scroll

gsap.to(figura,{
    rotation: 360,
    borderRadius: "50%",
    opacity: 0.2,
    backgroundColor:  "hsl(360,100%,50%)",
    ease: "none",
    scrollTrigger: {
        trigger: "body", //Indica que parte del html detona la animación
        start: "top top",
        end: "bottom bottom",
        scrub: true //Enlaza el timeline a el scroll
    }
});

let figura2 = getElementsByClassName("shape-fixed2")

gsap.set(figura2,{
    rotation: 0,
    backgroundColor: "hsl(0,100%,50%)", //hue - matiz, saturation - intensidad del color a pureza de color, light - prescencia de luz//
    opacity: 1,
    borderRadius: "5%",

});

//Animación a partir del scroll

gsap.to(figura2,{
    rotation: 360,
    borderRadius: "50%",
    opacity: 0.2,
    backgroundColor:  "hsl(360,100%,50%)",
    ease: "none",
    scrollTrigger: {
        trigger: "body", //Indica que parte del html detona la animación
        start: "top top",
        end: "bottom bottom",
        scrub: true //Enlaza el timeline a el scroll
    }
});


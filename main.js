
gsap.registerPlugin(ScrollTrigger);

let mm = gsap.matchMedia();


/* =====================================
   DESKTOP
===================================== */

mm.add("(min-width: 881px)", () => {

    var tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".tow",
            start: "0% 95%",
            end: "80% 60%",
            scrub: true
        }
    });

    tl.to("#can", {
        top: "145%",
        left: "77%",
        width: "30%",
        rotate: "-30deg"
    }, "can");

    tl.to("#leaf", {
        top: "153%",
        left: "75%",
        width: "12%",
        rotate: "0deg"
    }, "can");

    tl.to("#blackberry1", {
        top: "114%",
        left: "5%",
        width: "5%",
        rotate: "100deg"
    }, "can");

    tl.to("#blackberry2", {
        top: "125%",
        left: "83%",
        width: "12%",
        rotate: "100deg"
    }, "can");

    tl.to("#blackberry3", {
        top: "163%",
        left: "70%",
        width: "5%",
        rotate: "60deg"
    }, "can");


    var tl2 = gsap.timeline({
        scrollTrigger: {
            trigger: ".three",
            start: "0% 95%",
            end: "30% 50%",
            scrub: true
        }
    });

    tl2.to("#can", {
        top: "238%",
        left: "50%",
        width: "30%",
        rotate: "0deg"
    }, "can");

});


/* =====================================
   TABLET + MOBILE
===================================== */

mm.add("((min-width: 481px) and (max-width: 880px)", () => {

    var tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".tow",
            start: "0% 95%",
            end: "80% 60%",
            scrub: true
        }
    });

    tl.to("#can", {
        top: "135%",
        left: "72%",
        width: "42%",
        rotate: "-25deg"
    }, "can");

    tl.to("#leaf", {
        top: "145%",
        left: "67%",
        width: "18%",
        rotate: "0deg"
    }, "can");

    tl.to("#blackberry1", {
        top: "112%",
        left: "8%",
        width: "8%",
        rotate: "80deg"
    }, "can");

    tl.to("#blackberry2", {
        top: "125%",
        left: "78%",
        width: "14%",
        rotate: "90deg"
    }, "can");

    tl.to("#blackberry3", {
        top: "155%",
        left: "65%",
        width: "7%",
        rotate: "50deg"
    }, "can");


    var tl2 = gsap.timeline({
        scrollTrigger: {
            trigger: ".three",
            start: "0% 95%",
            end: "30% 50%",
            scrub: true
        }
    });

    tl2.to("#can", {
        top: "236%",
        left: "50%",
        width: "48%",
        rotate: "0deg"
    }, "can");

});


mm.add("(max-width: 480px)", () => {

    var tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".tow",
            start: "0% 95%",
            end: "80% 60%",
            scrub: true
        }
    });

    tl.to("#can", {
        top: "135%",
        left: "72%",
        width: "42%",
        rotate: "-25deg"
    }, "can");

    tl.to("#leaf", {
        top: "145%",
        left: "67%",
        width: "18%",
        rotate: "0deg"
    }, "can");

    tl.to("#blackberry1", {
        top: "112%",
        left: "8%",
        width: "8%",
        rotate: "80deg"
    }, "can");

    tl.to("#blackberry2", {
        top: "125%",
        left: "78%",
        width: "14%",
        rotate: "90deg"
    }, "can");

    tl.to("#blackberry3", {
        top: "155%",
        left: "65%",
        width: "7%",
        rotate: "50deg"
    }, "can");


    var tl2 = gsap.timeline({
        scrollTrigger: {
            trigger: ".three",
            start: "0% 95%",
            end: "30% 50%",
            scrub: true
        }
    });

    tl2.to("#can", {
        top: "242%",
        left: "62%",
        width: "48%",
        rotate: "0deg"
    }, "can");

});


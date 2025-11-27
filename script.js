function init() {
  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector(".main"),
    smooth: true,
  });

  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy(".main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: document.querySelector(".main").style.transform
      ? "transform"
      : "fixed",
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
  ScrollTrigger.refresh();
}

init();

var crsr= document.querySelector('.cursor');
var main= document.querySelector('.main');
var videos= document.querySelectorAll('video');

document.addEventListener('mousemove', function(dets){
  crsr.style.left = dets.clientX + 'px';
  crsr.style.top = dets.clientY + 'px';
});

// hover effect on videos
videos.forEach(video => {
  video.addEventListener("mouseenter", () => {
    crsr.classList.add("active");
    crsr.textContent = "View";   // shows text inside cursor
  });

  video.addEventListener("mouseleave", () => {
    crsr.classList.remove("active");
    crsr.textContent = "";       // remove text when leaving
  });
});

var tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".page1 h1",
    scroller: ".main",
    // markers: true,
    start: "top 24%",
    end: "top 0",
    scrub: 2.5,
  },
});

tl.to(
  ".page1 h1",
  {
    x: -100,
  },
  "anim"
);
tl.to(
  ".page1 h2",
  {
    x: 100,
  },
  "anim"
);
tl.to(
  ".page1 video",
  {
    width: "90%",
  },
  "anim"
);

var tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: ".page1 h1",
    scroller: ".main",
    // markers: true,
    start: "top -140%",
    end: "top -150%",
    scrub: 2.5,
  },
});

tl2.to('.main', {
  backgroundColor: '#fff',
  duration: 1
});


var tl3 = gsap.timeline({
  scrollTrigger: {
    trigger: ".page4",    // trigger when page4 comes into view
    scroller: ".main",
    // markers: true,        // keep markers for debugging
    start: "top center",  // when top of page4 hits middle of viewport
    end: "bottom center", // when bottom of page4 hits middle
    scrub: 2
  }
});

tl3.to(".main", {
  backgroundColor: "#0F0D0D",
  color: "#fff",
  duration: 1
});

var boxes = document.querySelectorAll(".box")
boxes.forEach(function(elem){
    elem.addEventListener("mouseenter",function(){
        var att = elem.getAttribute("data-image")
        crsr.style.width = "470px"
        crsr.style.height = "370px"
        crsr.style.borderRadius = "0"
        crsr.style.backgroundImage = `url(${att})`
    })
    elem.addEventListener("mouseleave",function(){
        elem.style.backgroundColor = "transparent"
        crsr.style.width = "20px"
        crsr.style.height = "20px"
        crsr.style.borderRadius = "50%"
        crsr.style.backgroundImage = `none`
    })
})

var h4 = document.querySelectorAll(".nav h4")
var purple = document.querySelector("#purple")
h4.forEach(function(elem){
    elem.addEventListener("mouseenter",function(){
        purple.style.display = "block"   
        purple.style.opacity = "1"
    })
    elem.addEventListener("mouseleave",function(){
        purple.style.display = "none"   
        purple.style.opacity = "0"
    })
})
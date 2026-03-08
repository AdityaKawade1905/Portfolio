// Toggle icon navbar
let menuIcon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  menuIcon.classList.toggle("fa-xmark");
  navbar.classList.toggle("active");
};

// Scroll section active link
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.onscroll = () => {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
      });
      let activeLink = document.querySelector("header nav a[href*=" + id + "]");
      if (activeLink) activeLink.classList.add("active");
    }
  });

  // Sticky navbar
  let header = document.querySelector("header");
  header.classList.toggle("sticky", window.scrollY > 100);

  // Remove toggle icon and navbar on scroll
  menuIcon.classList.remove("fa-xmark");
  navbar.classList.remove("active");
};

// scroll reveal
ScrollReveal({
    distance: "80px",
    duration: 2000,
    delay: 200,
});

ScrollReveal().reveal('.home-content, .heading' , { origin: "top" });
ScrollReveal().reveal('.home-img, .skills-container, .project-container, .contact form', { origin: "buttom" });
ScrollReveal().reveal('.home-contect h1, .about-img', { origin: "left" });
ScrollReveal().reveal('.home-contect p, .about-content', { origin: "right" });

// Typed js
const typed = new Typed(".mutiple-text", {
    strings: ["MERN Stack Developer", "Frontend Developer", "Web Developer"],
    typeSpeed: 40,
    backSpeed: 40,
    backDelay: 1000,
    loop: true,
});

// contact email js
const contactForm = document.getElementById("contact-form"),
    contactMessage = document.getElementById("contact-message")

const sendEmail = (e) =>{
    e.preventDefault()
    emailjs.sendForm('service_jvysys9', 'template_y653ip4', '#contact-form', '8jPuVou9LNU9nJIm-')
    .then(() => {
        msg.innerHTML = "Message sent successfully!"
        setTimeout(function(){
                    msg.innerHTML = ""
                },3000)
        
        contactForm.reset()
    })
}
contactForm.addEventListener('submit',sendEmail)
// Mobile menu toggle
const navToggle = document.getElementById("navToggle");
const mobileMenu = document.getElementById("mobileMenu");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
  });
}

// Close menu when clicking a link
document.querySelectorAll("#mobileMenu a").forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
  });
});

// Auto year
const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// Contact form -> WhatsApp
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", e => {
    e.preventDefault();

    const name = contactForm.querySelector("input[type='text']").value;
    const phone = contactForm.querySelector("input[type='tel']").value;
    const type = contactForm.querySelector("select").value;
    const msg = contactForm.querySelector("textarea").value;

    const text = `Hello Motor Claims Helpline,%0AName: ${name}%0APhone: ${phone}%0AClaim Type: ${type}%0ADetails: ${msg}`;
    window.open("https://wa.me/442922331181?text=" + text, "_blank");
  });
}

// Fade in animation
const animated = document.querySelectorAll(".claim-card, .testimonial, .contact-card");
animated.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(40px)";
  setTimeout(() => {
    el.style.transition = "0.6s";
    el.style.opacity = 1;
    el.style.transform = "translateY(0)";
  }, 400);
});


const modalData = {
used: ["Used Car Faults","If you purchased a vehicle which developed faults and the dealer refuses to assist, we can legally intervene and recover repair costs or refunds."],
accident: ["Accident Management","If you were involved in a non-fault accident we provide replacement vehicles and deal directly with third-party insurers."],
garage: ["Garage Repairs","Poor repairs, delays or damage caused by garages can be legally challenged."],
uninsured: ["Uninsured Driver","We assist when accidents involve uninsured drivers and recover compensation."],
warranty: ["Warranty Claims","Warranty companies often reject valid claims. We help overturn unfair refusals."],
insurance: ["Insurance Disputes","Insurance claim rejections can be legally challenged."],
finance: ["Faulty Car on Finance","If your financed vehicle is faulty, we handle finance company disputes."],
emissions: ["Diesel Emissions","You may qualify for diesel emission refunds."],
other: ["Other Vehicle Issues","Contact us for any vehicle related dispute."]
};

function openModal(key){
document.getElementById("modalTitle").innerText = modalData[key][0];
document.getElementById("modalText").innerText = modalData[key][1];
document.getElementById("claimModal").style.display="flex";
}
function closeModal(){
document.getElementById("claimModal").style.display="none";
}

let slides=document.querySelectorAll('.hero-slide');
let i=0;
setInterval(()=>{
  slides[i].classList.remove('active');
  i=(i+1)%slides.length;
  slides[i].classList.add('active');
},4500);

document.querySelector(".desk-form").addEventListener("submit", function(e){
  e.preventDefault();

  const name = this.querySelector("input[placeholder='Full Name']").value;
  const email = this.querySelector("input[placeholder='Email Address']").value;
  const subject = this.querySelector("input[placeholder='Subject']").value;
  const message = this.querySelector("textarea").value;

  const text =
    "Hello Motor Claims Helpline,%0A%0A" +
    "*New Enquiry Received*%0A" +
    "Name: " + name + "%0A" +
    "Email: " + email + "%0A" +
    "Subject: " + subject + "%0A%0A" +
    "Message:%0A" + message;

  window.open("https://wa.me/442922331181?text=" + text, "_blank");
});

document.addEventListener("DOMContentLoaded", function () {
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  if (!navToggle || !mobileMenu) return;

  navToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
  });

  mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
    });
  });
});


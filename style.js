// Typing effect


const typingElement = document.querySelector(".typing");

const words = ["NIkhil verma "];

let wordIndex = 0;

let charIndex = 0;

let currentWord = "";

let isDeleting = false;



function typeEffect() {

  currentWord = words[wordIndex];

  let displayText = currentWord.substring(0, charIndex);



  typingElement.textContent = displayText;



  if (!isDeleting && charIndex < currentWord.length) {

    charIndex++;

    setTimeout(typeEffect, 120);

  } else if (isDeleting && charIndex > 0) {

    charIndex--;

    setTimeout(typeEffect, 60);

  } else {

    if (!isDeleting) {

      isDeleting = true;

      setTimeout(typeEffect, 1000);

    } else {

      isDeleting = false;

      wordIndex = (wordIndex + 1) % words.length;

      setTimeout(typeEffect, 200);

    }

  }

}

typeEffect();



// Scroll Reveal Effect

const reveals = document.querySelectorAll("section");



function revealOnScroll() {

  const windowHeight = window.innerHeight;

  const revealPoint = 100;



  reveals.forEach((reveal) => {

    const revealTop = reveal.getBoundingClientRect().top;



    if (revealTop < windowHeight - revealPoint) {

      reveal.classList.add("active");

    } else {

      reveal.classList.remove("active");

    }

  });

}

window.addEventListener("scroll", revealOnScroll);

document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('.contact-form');

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // Prevent page reload

    const userName = document.getElementById('name').value;
    const messageContainer = document.createElement('p');
    messageContainer.classList.add('thank-you-message');
    messageContainer.textContent = `Thank you, ${userName}! We will get back to you soon.`;

    // Clear the form
    form.reset();

    // Show message below the form
    form.parentNode.appendChild(messageContainer);

    // Optionally, hide the message after a few seconds
    setTimeout(function () {
      messageContainer.remove();
    }, 6000); // 6 seconds
  });
});

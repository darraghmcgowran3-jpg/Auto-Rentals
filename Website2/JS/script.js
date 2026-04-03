// Carousel functionality
let currentImageIndex = 0;
const images = ['../Assets/Images/ferrari.jpg', '../Assets/Images/lamborghini.jpg', '../Assets/Images/porsche.jpg'];

function showImage(index) {
  const img = document.getElementById('carousel-image');
  if (img) {
    img.src = images[index];
  }
}

function nextImage() {
  currentImageIndex = (currentImageIndex + 1) % images.length;
  showImage(currentImageIndex);
}

function prevImage() {
  currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
  showImage(currentImageIndex);
}

// Initialize the carousel with the first image
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded');
  showImage(currentImageIndex);
  loadCarListings();

  // Handle contact form submission
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for your message! We will get back to you soon.');
      contactForm.reset();
    });
  }

  // Add audio element for click cues
  const audioElement = document.createElement('audio');
  audioElement.id = 'clickAudio';
  audioElement.src = '../Assets/Audio/rev.wav';
  audioElement.preload = 'auto';
  audioElement.style.display = 'none'; // Hide the element
  document.body.appendChild(audioElement);
  console.log('Audio element added:', audioElement);

  // Add click event listener to document for audio cues
  document.addEventListener('click', function(event) {
    console.log('Click detected on:', event.target);
    const audio = document.getElementById('clickAudio');
    if (audio) {
      audio.currentTime = 0; // Reset to start for each click
      audio.play().then(() => {
        console.log('Audio played successfully');
      }).catch(error => {
        console.error('Audio play failed:', error);
      });
    } else {
      console.error('Audio element not found');
    }
  });
});

// Car listings functionality
const carsData = [
  {
    name: "Ferrari 488",
    price: "$1000/day",
    image: "ferrari.jpg",
    link: "contact.html"
  },
  {
    name: "Lamborghini Aventador",
    price: "$1200/day",
    image: "lamborghini.jpg",
    link: "contact.html"
  },
  {
    name: "Porsche 911",
    price: "$900/day",
    image: "porsche.jpg",
    link: "contact.html"
  }
];

function loadCarListings() {
  console.log('loadCarListings called');
  const container = document.getElementById('car-listings-container');
  console.log('Container:', container);
  if (!container) return; // Only run on pages with the container

  carsData.forEach(car => {
    console.log('Adding car:', car.name);
    const carItem = document.createElement('div');
    carItem.className = 'car-item';

    carItem.innerHTML = `
      <img src="../Assets/Images/${car.image}" alt="${car.name}">
      <h2>${car.name}</h2>
      <p>${car.price}</p>
      <button onclick="window.location.href='${car.link}'">Get a Quote</button>
    `;

    container.appendChild(carItem);
  });
  console.log('Cars added');
}
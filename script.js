// --- BAGIAN 1: LIGHTBOX LOGIC ---
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const captionText = document.getElementById('caption');
const closeBtn = document.getElementsByClassName('close')[0];

const galleryItems = document.querySelectorAll('.gallery-item img');

galleryItems.forEach(item => {
    item.addEventListener('click', function() {
        lightbox.style.display = "block";
        lightboxImg.src = this.src;
        captionText.innerHTML = this.nextElementSibling.querySelector('h3').innerHTML;
    });
});

closeBtn.onclick = function() {
    lightbox.style.display = "none";
}

lightbox.addEventListener('click', function(e) {
    if (e.target !== lightboxImg) {
        lightbox.style.display = "none";
    }
});

// --- BAGIAN 2: SLIDER LOGIC ---
const track = document.getElementById('galleryTrack');
const buttons = document.querySelectorAll('.slider-btn');

function slideGallery(pageIndex) {
    const percentage = pageIndex * -50;
    track.style.transform = `translateX(${percentage}%)`;
    buttons.forEach(btn => btn.classList.remove('active'));
    buttons[pageIndex].classList.add('active');
}

// --- BAGIAN 3: SCROLL REVEAL ---
const observerOptions = {
    threshold: 0.15 
};

const observerCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-item');
            observer.unobserve(entry.target); 
        }
    });
};

const observer = new IntersectionObserver(observerCallback, observerOptions);
const hiddenElements = document.querySelectorAll('.hidden-item');
hiddenElements.forEach((el) => observer.observe(el));
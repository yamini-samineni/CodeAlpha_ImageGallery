
// Get all gallery images
let galleryItems = document.querySelectorAll(".gallery-item");

// Get lightbox elements
let lightbox = document.getElementById("lightbox");

let lightboxImage = document.getElementById("lightboxImage");

let imageCaption = document.getElementById("imageCaption");

let closeBtn = document.getElementById("closeBtn");

let nextBtn = document.getElementById("nextBtn");

let prevBtn = document.getElementById("prevBtn");

// Store currently selected image
let currentIndex = 0;


// Function to get visible images
function getVisibleImages() {

    return Array.from(galleryItems).filter(item => {
        return item.style.display !== "none";
    });

}


// Open image in lightbox
function openLightbox(index) {

    let visibleImages = getVisibleImages();

    currentIndex = index;

    let selectedItem = visibleImages[currentIndex];

    let image = selectedItem.querySelector("img");

    let title = selectedItem.querySelector("h3");

    lightboxImage.src = image.src;

    lightboxImage.alt = image.alt;

    imageCaption.textContent = title.textContent;

    lightbox.classList.add("active");

}


// Click on gallery images
galleryItems.forEach(item => {

    item.addEventListener("click", function() {

        let visibleImages = getVisibleImages();

        let index = visibleImages.indexOf(item);

        openLightbox(index);

    });

});


// Next image
function nextImage() {

    let visibleImages = getVisibleImages();

    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    openLightbox(currentIndex);

}


// Previous image
function previousImage() {

    let visibleImages = getVisibleImages();

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    openLightbox(currentIndex);

}


// Close lightbox
function closeLightbox() {

    lightbox.classList.remove("active");

}


// Button events
nextBtn.addEventListener("click", nextImage);

prevBtn.addEventListener("click", previousImage);

closeBtn.addEventListener("click", closeLightbox);


// Close when clicking outside the image
lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// Category filtering
let filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        let category = button.getAttribute("data-filter");

        // Update active button
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Show matching images
        galleryItems.forEach(item => {

            let itemCategory = item.getAttribute("data-category");

            if (category === "all" || category === itemCategory) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }

        });

    });

});


// Keyboard controls
document.addEventListener("keydown", function(event) {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {
        closeLightbox();
    }

    else if (event.key === "ArrowRight") {
        nextImage();
    }

    else if (event.key === "ArrowLeft") {
        previousImage();
    }

});

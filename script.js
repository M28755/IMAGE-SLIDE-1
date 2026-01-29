//selecting images, next button and prev button
const images = document.querySelectorAll('.image-container img');
const nextButton = document.querySelector('.next');
const prevButton = document.querySelector('.prev');

let currentIndex = 0;
//function to remove and add active class to the current image
function showImage() {
  //remove active class from all images
  images.forEach(img => img.classList.remove('active'));
  //add active class to the current image
  images[currentIndex].classList.add('active');
}
nextButton.addEventListener('click', () => {
  currentIndex++;
  if(currentIndex >= images.length) {
    currentIndex = 0;
  }
  showImage(currentIndex);
});
prevButton.addEventListener('click', () => {
  currentIndex--;
  if(currentIndex < 0) {
    currentIndex = images.length - 1;
  }
  showImage(currentIndex);
});
//set interval to show next image 
//500 milliseconds is 0.5 seconds

setInterval(showImage, 500);

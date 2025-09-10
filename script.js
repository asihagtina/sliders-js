let sliders = document.querySelectorAll('.slider');
let dotsContainer = document.querySelector('.dots-container');
let nextBtn = document.querySelector('.nav.next');
let prevBtn = document.querySelector('.nav.prev');

let currentIndex = 0;
let autoPlayInterval;

// Buat dots sesuai jumlah slider
sliders.forEach((_, i) => {
    let dot = document.createElement('div');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
        currentIndex = i;
        showSlider(currentIndex);
        resetAutoPlay();
    });
    dotsContainer.appendChild(dot);
});

function showSlider(index) {
    sliders.forEach((slider, i) => {
        slider.classList.remove('active');
        dotsContainer.children[i].classList.remove('active');
    });

    sliders[index].classList.add('active');
    dotsContainer.children[index].classList.add('active');
}

function nextSlider() {
    currentIndex = (currentIndex + 1) % sliders.length;
    showSlider(currentIndex);
}

function prevSlider() {
    currentIndex = (currentIndex - 1 + sliders.length) % sliders.length;
    showSlider(currentIndex);
}

nextBtn.addEventListener('click', () => {
    nextSlider();
    resetAutoPlay();
});

prevBtn.addEventListener('click', () => {
    prevSlider();
    resetAutoPlay();
});

function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlider, 5000);
}

function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
}

function createDots() {
    sliders.forEach((_, i) => {
        let dot = document.createElement('span')
        dot.classList.add('dot')
        dot.addEventListener('click', () => {
            currentIndex = i
            showSlider(currentIndex)
            resetAutoPlay()
        })
        dotsContainer.appendChild(dot)
    })
    showSlider(currentIndex)
}

startAutoPlay();

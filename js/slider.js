class Slider {
    constructor(container) {
        this.container = container;
        this.track = container.querySelector('.slider__track');
        this.slides = container.querySelectorAll('.slider__slide');
        this.prevBtn = container.querySelector('.slider__btn--prev');
        this.nextBtn = container.querySelector('.slider__btn--next');
        this.sliderContainer = container.querySelector('.slider__container');
        
        this.currentPosition = 0;
        this.slideWidth = 320; 
        this.visibleSlides = this.calculateVisibleSlides();
        this.isDragging = false;
        this.startX = 0;
        this.currentX = 0;
        this.dragStartPosition = 0;
        
        this.init();
    }
    
    calculateVisibleSlides() {
        const containerWidth = this.sliderContainer.offsetWidth;
        return Math.floor(containerWidth / this.slideWidth);
    }
    
    init() {
        this.updateButtons();
        this.addEventListeners();
        this.handleResize();
    }
    
    addEventListeners() {
        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());
        window.addEventListener('resize', () => this.handleResize());
        this.addMouseEvents();
        this.addTouchEvents();
    }
    
    addMouseEvents() {
        this.sliderContainer.addEventListener('mousedown', (e) => {
            this.startDrag(e.clientX);
        });
        
        document.addEventListener('mousemove', (e) => {
            if (!this.isDragging) return;
            this.drag(e.clientX);
        });
        
        document.addEventListener('mouseup', (e) => {
            if (!this.isDragging) return;
            this.endDrag();
        });
        document.addEventListener('mouseleave', (e) => {
            if (!this.isDragging) return;
            this.endDrag();
        });
    }
    
    addTouchEvents() {
        this.sliderContainer.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.startDrag(e.touches[0].clientX);
        });
        
        this.sliderContainer.addEventListener('touchmove', (e) => {
            if (!this.isDragging) return;
            e.preventDefault();
            this.drag(e.touches[0].clientX);
        });
        
        this.sliderContainer.addEventListener('touchend', (e) => {
            if (!this.isDragging) return;
            this.endDrag();
        });
        
        this.sliderContainer.addEventListener('touchcancel', (e) => {
            if (!this.isDragging) return;
            this.endDrag();
        });
    }
    
    startDrag(clientX) {
        this.isDragging = true;
        this.startX = clientX;
        this.dragStartPosition = this.currentPosition;
        this.track.style.transition = 'none';
        this.sliderContainer.style.cursor = 'grabbing';
        document.body.style.userSelect = 'none';
    }
    
    drag(clientX) {
        this.currentX = clientX;
        const diff = this.currentX - this.startX;
        const maxPosition = 0;
        const minPosition = -((this.slides.length - 1) * this.slideWidth);
        const newPosition = this.dragStartPosition + diff;
        const constrainedPosition = Math.min(maxPosition, Math.max(minPosition, newPosition));
        this.track.style.transform = `translateX(${constrainedPosition}px)`;
    }
    
    endDrag() {
        this.isDragging = false;
        this.sliderContainer.style.cursor = 'grab';
        this.track.style.transition = 'transform 0.5s ease';
        document.body.style.userSelect = '';
        
        const diff = this.currentX - this.startX;
        const threshold = 50; 
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                this.slidePrev();
            } else {
                this.slideNext();
            }
        } else {
            this.moveTo(this.currentPosition);
        }
    }
    
    slidePrev() {
        const maxPosition = 0;
        const minPosition = -((this.slides.length - this.visibleSlides) * this.slideWidth);
        
        let newPosition = this.currentPosition + this.slideWidth * this.visibleSlides;
        newPosition = Math.min(newPosition, maxPosition);
        const alignedPosition = this.alignPosition(newPosition);
        this.moveTo(alignedPosition);
        this.updateButtons();
    }
    
    slideNext() {
        const maxPosition = 0;
        const minPosition = -((this.slides.length - this.visibleSlides) * this.slideWidth);
        
        let newPosition = this.currentPosition - this.slideWidth * this.visibleSlides;
        newPosition = Math.max(newPosition, minPosition);
        const alignedPosition = this.alignPosition(newPosition);
        this.moveTo(alignedPosition);
        this.updateButtons();
    }
    
    alignPosition(position) {
        const slideIndex = Math.round(-position / this.slideWidth);
        return -slideIndex * this.slideWidth;
    }
    
    handleResize() {
        this.visibleSlides = this.calculateVisibleSlides();
        this.updateButtons();
        const maxPosition = 0;
        const minPosition = -((this.slides.length - this.visibleSlides) * this.slideWidth);
        this.currentPosition = Math.min(maxPosition, Math.max(minPosition, this.currentPosition));
        
        this.moveTo(this.currentPosition);
    }
    
    prev() {
        this.slidePrev();
    }
    
    next() {
        this.slideNext();
    }
    
    moveTo(position) {
        this.track.style.transform = `translateX(${position}px)`;
        this.currentPosition = position;
    }
    
    updateButtons() {
        const maxPosition = 0;
        const minPosition = -((this.slides.length - this.visibleSlides) * this.slideWidth);
        
        this.prevBtn.disabled = this.currentPosition >= maxPosition;
        this.nextBtn.disabled = this.currentPosition <= minPosition;
        if (this.prevBtn.disabled) {
            this.prevBtn.style.opacity = '0.5';
            this.prevBtn.style.cursor = 'not-allowed';
        } else {
            this.prevBtn.style.opacity = '1';
            this.prevBtn.style.cursor = 'pointer';
        }
        
        if (this.nextBtn.disabled) {
            this.nextBtn.style.opacity = '0.5';
            this.nextBtn.style.cursor = 'not-allowed';
        } else {
            this.nextBtn.style.opacity = '1';
            this.nextBtn.style.cursor = 'pointer';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const sliderContainer = document.querySelector('.slider');
    if (sliderContainer) {
        new Slider(sliderContainer);
    }
});
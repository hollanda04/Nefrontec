//SLIDER
document.addEventListener('DOMContentLoaded', () => {
    const radioButtons = document.querySelectorAll('input[name="radio-btn"]');
    const manualButtons = document.querySelectorAll('.manual-btn');
    const slides = document.querySelector('.slides');
    const slideWidth = 300; 

    function updateIndicators(activeIndex) {
        manualButtons.forEach((btn, index) => {
            if (index === activeIndex) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

    }

    radioButtons.forEach((radio, index) => {
        radio.addEventListener('change', () => {
            
            slides.style.marginLeft = `-${index * slideWidth}px`;
            updateIndicators(index);
        });
    });


    const initialCheckedRadio = document.querySelector('input[name="radio-btn"]:checked');
    if (initialCheckedRadio) {
        const initialIndex = Array.from(radioButtons).indexOf(initialCheckedRadio);
        updateIndicators(initialIndex);
    } else {

        radioButtons[0].checked = true;
        updateIndicators(0);
        slides.style.marginLeft = '0px';
    }


    let counter = 1;
    setInterval(() => {
        document.getElementById('radio' + counter).checked = true;
        updateIndicators(counter - 1);
        slides.style.marginLeft = `-${(counter - 1) * slideWidth}px`;

        counter++;
        if (counter > radioButtons.length) {
            counter = 1;
        }
    }, 5000); 
});
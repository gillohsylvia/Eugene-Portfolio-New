document.addEventListener('DOMContentLoaded', function() {
    const readMoreButtons = document.querySelectorAll('.btn_project');

    readMoreButtons.forEach(button => {
        button.addEventListener('click', function () {
            const parentBox = button.closest('.services-box');
            const hiddenContent = parentBox.querySelector('.hidden-content');
            // const aboutImage = parentBox.querySelector('.about-img img');

            const computedStyle = window.getComputedStyle(hiddenContent);
            const displayValue = computedStyle.getPropertyValue('display');

            if (displayValue === 'none' || displayValue === '') {
                hiddenContent.style.display = 'block';
                button.textContent = 'Read Less';
                // aboutImage.style.display = 'none'; // Hide the image
            } else {
                hiddenContent.style.display = 'none';
                button.textContent = 'Read More';
                // aboutImage.style.display = 'block'; // Show the image
            }
        });
    });
});
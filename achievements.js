document.addEventListener('DOMContentLoaded', function() {
    const readMoreButton = document.querySelector('.btn_project2');
    const hiddenContent = document.getElementById('achievements-hidden-content');

    readMoreButton.addEventListener('click', function() {
        // Toggle the 'hidden-content2' class to show/hide the content
        hiddenContent.classList.toggle('hidden-content2');

        // Change button text based on content visibility
        if (hiddenContent.classList.contains('hidden-content2')) {
            readMoreButton.textContent = 'Read More';
        } else {
            readMoreButton.textContent = 'Read Less';
        }
    });
});

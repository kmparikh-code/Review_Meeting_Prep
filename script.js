// Meeting Prep Survey JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('surveyForm');
    const thankYouPage = document.getElementById('thankYouPage');
    
    // Handle checkbox buttons (multiple selection)
    const checkboxButtons = document.querySelectorAll('.checkbox-button');
    checkboxButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.classList.toggle('selected');
            
            // Handle conditional text boxes
            const triggerId = this.getAttribute('data-triggers');
            if (triggerId) {
                const conditionalElement = document.getElementById(triggerId + '-text');
                if (conditionalElement) {
                    if (this.classList.contains('selected')) {
                        conditionalElement.style.display = 'block';
                    } else {
                        conditionalElement.style.display = 'none';
                    }
                }
            }
        });
    });
    
    // Handle radio buttons (single selection)
    const radioButtons = document.querySelectorAll('.radio-button');
    radioButtons.forEach(button => {
        button.addEventListener('click', function() {
            const question = this.getAttribute('data-question');
            
            // Deselect all buttons in this question group
            document.querySelectorAll(`.radio-button[data-question="${question}"]`).forEach(btn => {
                btn.classList.remove('selected');
            });
            
            // Select this button
            this.classList.add('selected');
            
            // Handle conditional text boxes
            const triggerId = this.getAttribute('data-triggers');
            
            // Hide all conditional elements for this question
            document.querySelectorAll(`[id^="${question}-"]`).forEach(el => {
                if (el.classList.contains('conditional-text')) {
                    el.style.display = 'none';
                }
            });
            
            // Show the triggered conditional element if exists
            if (triggerId) {
                const conditionalElement = document.getElementById(triggerId + '-text');
                if (conditionalElement) {
                    conditionalElement.style.display = 'block';
                }
            }
        });
    });
    
    // Handle form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Hide form and show thank you page
        form.style.display = 'none';
        thankYouPage.style.display = 'block';
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});


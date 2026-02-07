// document.getElementById('contact_form').addEventListener('submit', function(event) {
//     event.preventDefault(); // Prevent the default form submission
    
//     // Collect form data
//     const name = document.getElementById('name').value;
//     const email = document.getElementById('email').value;
//     const number = document.getElementById('number').value;
//     const subject = document.getElementById('subject').value;
//     const message = document.getElementById('message').value;
    
//     // Create an object to hold the form data
//     const formData = {
//         name: name,
//         email: email,
//         phone: number,
//         subject: subject,
//         message: message
//     };

//     // Send form data to the server using Fetch API
//     fetch('https://eugene-nyasudi-portfolio-website.onrender.com/request', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify(formData) // Convert form data to JSON
//     })
//     .then(response => response.json()) // Parse the JSON response from the server
//     .then(data => {
//         // Handle the response data if needed
//         if (data.message === 'Request sent') {
//             alert('Message sent successfully!'); // Show an alert for successful message sending
            
//             // Clear input fields after successful submission
//             document.getElementById('name').value = '';
//             document.getElementById('email').value = '';
//             document.getElementById('number').value = '';
//             document.getElementById('subject').value = '';
//             document.getElementById('message').value = '';
//         } else {
//             alert('Failed to send message.'); // Show an alert if message sending fails
//         }
//     })
//     .catch(error => {
//         // Handle errors if any
//         console.error('Error:', error);
//     });
// });

document.getElementById('contact_form').addEventListener('submit', function(event) {
  event.preventDefault();

  const formData = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    phone: document.getElementById('number').value,
    subject: document.getElementById('subject').value,
    message: document.getElementById('message').value
  };

  fetch('/api/contact', {   // ✅ serverless endpoint
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(formData)
  })
  .then(async response => {
    const data = await response.json();

    if (response.ok) {
      alert('Message sent successfully!');
      document.getElementById('contact_form').reset();
    } else {
      console.error(data);
      alert('Failed to send message.');
    }
  })
  .catch(error => {
    console.error('Network error:', error);
    alert('Server error.');
  });
});

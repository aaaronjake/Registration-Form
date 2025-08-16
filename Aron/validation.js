document.querySelector('form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent actual form submission

    // Get form elements
    const first = document.getElementById('first').value.trim();
    const middle = document.getElementById('middle').value.trim();
    const last = document.getElementById('last').value.trim();
    const suffix = document.getElementById('suffix').value;
    const mobile = document.getElementById('mobile').value.trim();
    const email = document.getElementById("email").value;
    const idNumber = document.getElementById('idNumber').value.trim();
    const batchNumber = document.getElementById('batchNumber').value;
    const technology = document.getElementById('technology').value;

    let emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let mobileRegex = /^\d{10}$/;
    let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[a-zA-Z\d!@#$%^&*]{8,}$/;

    if (!emailRegex.test(email)) {
        alert("Invalid email address!");
        return;
    }
    // Basic validations
    if (!first) {
        alert('First Name is required.');
        return;
    }
    if (!middle) {
        alert('Middle Name is required.');
        return;
    }
    if (!last) {
        alert('Last Name is required.');
        return;
    }
    if (!suffix || suffix === '') {
        alert('Please select a suffix.');
        return;
    }
    if (!mobileRegex.test(mobile)) {
        alert('Please enter a valid 10-digit Contact number.');
        return;
    }
    /*if (!email || !validateEmail(email)) {
        alert('Please enter a valid Email address.');
        return;
    }*/
    if (!idNumber || idNumber.length !== 16) {
        alert('ID number must be exactly 16 characters.');
        return;
    }
    if (!batchNumber) {
        alert('Please select a Batch Number.');
        return;
    }
    if (!technology) {
        alert('Please select a Technology.');
        return;
    }

    // All validations passed
    alert('Registration successful!');

    // Optionally, you can clear the form after successful submission
    // this.reset();
});
 
// Email validation helper function
/*function validateEmail(email) {
    // Simple regex for basic email validation
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}*/

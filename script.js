function showForm() {
    document.getElementById('joinFormSection').style.display = 'block';
}

function validateForm() {
    let name = document.getElementById('name').value.trim();
    let email = document.getElementById('email').value.trim();
    let mobile = document.getElementById('mobile').value.trim();
    let msg = document.getElementById('formMsg');

    if (name === '' || email === '' || mobile === '') {
        msg.textContent = 'Please fill all fields.';
        msg.style.color = 'red';
        return false;
    }
    // Simple email check
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        msg.textContent = 'Invalid email!';
        msg.style.color = 'red';
        return false;
    }
    // Mobile should be 10 digits
    if (!/^\d{10}$/.test(mobile)) {
        msg.textContent = 'Mobile number must be 10 digits!';
        msg.style.color = 'red';
        return false;
    }
    msg.textContent = 'Thank you for joining!';
    msg.style.color = 'green';
    return false; // Prevent form actual submission (demo)
}

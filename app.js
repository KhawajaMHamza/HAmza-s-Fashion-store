var firebaseConfig = {
    apiKey: "AIzaSyBC5AUwlj6riTpS6vwpwcJHIUzGvtRvxpE",
    authDomain: "contact-form-3a37d.firebaseapp.com",
    databaseURL: "https://contact-form-3a37d-default-rtdb.firebaseio.com",
    projectId: "contact-form-3a37d",
    storageBucket: "contact-form-3a37d.firebasestorage.app",
    messagingSenderId: "393646145475",
    appId: "1:393646145475:web:de54a226307244f8ce0776"
};

// Initialize Firebase with error handling
try {
    var app = firebase.initializeApp(firebaseConfig);
    var db = firebase.database().ref("userForm");
    console.log("Firebase initialized successfully");
} catch (error) {
    console.error("Firebase initialization error:", error);
}

function submitForm() {
    // Add loading state
    var submitBtn = document.querySelector('.submit-btn');
    var originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    var name = document.getElementById("name").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var message = document.getElementById("message").value.trim();

    // Validate fields
    if (name === "" || phone === "" || message === "") {
        alert("⚠️ Please fill out all fields before submitting.");
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        return;
    }

    // Create data object
    var formData = {
        name: name,
        phone: phone,
        message: message,
        timestamp: firebase.database.ServerValue.TIMESTAMP
    };

    // Send to Firebase with error handling
    db.push(formData)
        .then(() => {
            alert("✅ Message sent successfully!");
            document.getElementById("contactForm").reset();
        })
        .catch(error => {
            console.error("Error saving to Firebase:", error);
            alert("❌ Error sending message. Please try again.");
        })
        .finally(() => {
            // Reset button state
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        });
}

// Add form submit handler for 'Enter' key
document.getElementById("contactForm").addEventListener('submit', function(e) {
    e.preventDefault();
    submitForm();
});
document.getElementById('complaintForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const complaint = document.getElementById('complaint').value;

    // Create a new complaint item
    const complaintItem = document.createElement('li');
    complaintItem.innerHTML = `
        <span>Name:</span> ${name} <br>
        <span>Email:</span> ${email} <br>
        <span>Complaint:</span> ${complaint}
    `;

    // Append to the complaint list
    document.getElementById('complaintList').appendChild(complaintItem);

    // Clear form fields
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('complaint').value = '';
});
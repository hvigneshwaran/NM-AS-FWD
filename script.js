document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let dob = document.getElementById("dob").value;
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
 let course = document.getElementById("course").value;
   let year = document.getElementById("year").value;
    let valid = true;

    // Name
    if (name === "") {
        document.getElementById("nameError").innerText = "Name required";
        valid = false;
    } else document.getElementById("nameError").innerText = "";
    // DOB
    if (dob === "") {
        document.getElementById("dobError").innerText = "Select DOB";
        valid = false;
    } else document.getElementById("dobError").innerText = "";

    // Email
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        document.getElementById("emailError").innerText = "Invalid email";
        valid = false;
    } else document.getElementById("emailError").innerText = "";

    // Phone
    if (phone.length !== 10 || isNaN(phone)) {
        document.getElementById("phoneError").innerText = "Enter 10 digit number";
        valid = false;
    } else document.getElementById("phoneError").innerText = "";

    // ✅ SUCCESS
    if (valid) {

        // popup
        alert("Registered Successfully");

        // store data
        let student = { name, dob, email, phone, course, year };
      // show table in same page
document.getElementById("form").style.display = "none";
document.getElementById("tableSection").style.display = "block";
      let table = document.getElementById("dataTable");
let row = table.insertRow();

row.insertCell(0).innerText = name;
row.insertCell(1).innerText = dob;
row.insertCell(2).innerText = email;
row.insertCell(3).innerText = phone;
row.insertCell(4).innerText = course;
row.insertCell(5).innerText = year;     
    }
});
function validateForm() 
{
    let valid = true;
    const name = document.getElementById("name").value.trim();
    const age = document.getElementById("age").value.trim();
    const mobileno = document.getElementById("mobileno").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const subject = document.getElementById("subject").value;
    const agree = document.getElementById("agree").checked;
    if (name === "") 
        {
        document.getElementById("nameerror").textContent = "Name is required";
        valid = false;
    } 
    else
         {
        document.getElementById("nameerror").textContent = "";
    }
    if (age === "" || age < 18 )
        {
        document.getElementById("ageerror").textContent = "Age must be 18 or above";
        valid = false;
    } 
    else 
        {
        document.getElementById("ageerror").textContent = "";
    }
    const mobilePattern = /^[0-9]{10}$/;
    if (!mobilePattern.test(mobileno)) 
        {
        document.getElementById("mobilenoerror").textContent = "Enter a valid 10-digit mobile number";
        valid = false;
    } 
    else 
        {
        document.getElementById("mobilenoerror").textContent = "";
    }
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) 
        {
        document.getElementById("emailerror").textContent = "Enter a valid email address";
        valid = false;
    } 
    else 
        {
        document.getElementById("emailerror").textContent = "";
    }
    if (password.length < 6) 
        {
        document.getElementById("passworderror").textContent = "Password must be at least 6 characters";
        valid = false;
    } 
    else 
        {
        document.getElementById("passworderror").textContent = "";
    }
    if (subject === "") 
        {
        document.getElementById("subjecterror").textContent = "Please select a course";
        valid = false;
    } 
    else 
        {
        document.getElementById("subjecterror").textContent = "";
    }
    if (!agree) 
        {
        document.getElementById("checkboxerror").textContent = "You must agree before submitting";
        valid = false;
    } 
    else 
        {
        document.getElementById("checkboxerror").textContent = "";
    }

    return valid;
}

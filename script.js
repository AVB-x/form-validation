function validateForm(){
    let name = document.getElementById("fname").value;
    let subject = document.getElementById("subject").value;
    let email = document.getElementById("email").value;
    let number = document.getElementById("phone").value;
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirmPassword").value;
    let terms = document.getElementById("term").checked;
    let gender = document.querySelector('input[name="gender"]:checked');
    let errormessage1 = document.getElementById("errorMessage1");
    let errormessage2 = document.getElementById("errorMessage2");
    let errormessage3 = document.getElementById("errorMessage3");
    let errormessage4 = document.getElementById("errorMessage4");
    let errormessage5 = document.getElementById("errorMessage5");
    let errormessage6 = document.getElementById("errorMessage6");
    let errormessage7 = document.getElementById("errorMessage7");
    let errormessage8 = document.getElementById("errorMessage8");


    errormessage1.innerHTML = " ";
    document.getElementById('errorMessage1').style.color = 'red'

    if (name.length <= 5) {
        errormessage1.innerHTML = "Name must be more than five characters long.";
        return false;
    }

    errormessage2.innerHTML = " ";
    document.getElementById('errorMessage2').style.color = 'red'


    if (subject.length <= 5) {
        errormessage2.innerHTML = "Subject must be more than five characters long.";
        return false;
    }

    errormessage3.innerHTML = " ";
    document.getElementById('errorMessage3').style.color = 'red'


    if (!email.includes ('.')|| !email.includes('@')){
        errormessage3.innerHTML = "PLease enter a vaild email address e.g example@gmail.com";
        return false;
    }


    errormessage4.innerHTML = " ";
    document.getElementById('errorMessage4').style.color = 'red'



    if (number.length != 10) {
        errormessage4.innerHTML = "Put correct phone number.";
        return false;
    }

    errormessage5.innerHTML = " ";
    document.getElementById('errorMessage5').style.color = 'red'


    if (password.length <=8) {
        errormessage5.innerHTML = " Please enter a strong password.";
        return false;
    }


    errormessage6.innerHTML = " ";
    document.getElementById('errorMessage6').style.color = 'red'
    

    if (confirm != password) {
        errormessage6.innerHTML = "Put the right password Asshole";
        return false;
    }

    errormessage7.innerHTML = " ";
    document.getElementById('errorMessage7').style.color = 'red'


    if (!gender) {
        errormessage7.innerHTML = "Please select your gender";
        return false;
    }

    errormessage8.innerHTML = " ";
    document.getElementById('errorMessage8').style.color = 'red'
    
    if (!terms) {
        errormessage8.innerHTML = "Please agree to the terms";
        return false;
    }

    
    


}


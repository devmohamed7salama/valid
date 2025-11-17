


function valiData() {

    const uname = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const pass = document.getElementById('pass').value;
    const cpass = document.getElementById('cpass').value;

    const alert_title = document.getElementById('alert-title');
    const alert_info = document.getElementById('alert-info');



    if (uname == "" && email == "" && pass == "" && cpass == "") {

        alert_title.innerHTML = "EMPTY INPUT!"
        alert_info.innerHTML = "Enter your data"
        document.getElementById("alertsignUp").className = "alert alert-danger alert-dismissible fade show"
        return false;

    } else if (uname.length < 3) {

        alert_title.innerHTML = "Short name!"
        alert_info.innerHTML = "Enter true name"
        document.getElementById("alertsignUp").className = "alert alert-danger alert-dismissible fade show"
        return false;

    } else if (email.indexOf("@", 3) == -1 || email.indexOf(".com") == -1) {

        alert_title.innerHTML = "Not valid email!"
        alert_info.innerHTML = "Enter real email"
        document.getElementById("alertsignUp").className = "alert alert-danger alert-dismissible fade show"
        return false;

    } else if (pass.length < 8) {

        alert_title.innerHTML = "Weak password"
        alert_info.innerHTML = "Password more than 8 elements"
        document.getElementById("alertsignUp").className = "alert alert-danger alert-dismissible fade show"
        return false;

    }
    else if (pass != cpass) {

        alert_title.innerHTML = "Match password"
        alert_info.innerHTML = "Confirm password"
        document.getElementById("alertsignUp").className = "alert alert-danger alert-dismissible fade show"
        return false;

    }
    sessionStorage.setItem("username", uname);
    window.location.href = "welcom.html";
    return true;

}

const username = sessionStorage.getItem("username");

if (username) {
    document.getElementById("welcome-text").innerHTML = `Welcome, ${username}!`;
} else {
    document.getElementById("welcome-text").innerHTML = "Welcome!";
}





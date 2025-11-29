

const form = document.getElementById("form");
const usersname = document.getElementById("usersname");
const usersemail = document.getElementById("usersemail");
const Password = document.getElementById("Password");
const confirmPassword = document.getElementById("confirmPassword");

let isEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
let alphabet = /^[A-Za-z]+$/;

function userinfo(details) {
    details.forEach((input) => {
        if (input.value.trim() === "") {
            errormsg(input, `${useridnames(input)} is required`);
        } else {
            successmsg(input);
        }
    });
}

function errormsg(input, message) {
    const formdetails = input.parentElement;
    formdetails.className = "formdetails error-details";
    formdetails.querySelector(".err-msg").innerHTML = message;
}

function successmsg(input) {
    const formdetails = input.parentElement;
    formdetails.className = "formdetails success-details";
    formdetails.querySelector(".err-msg").innerHTML = "";
}

function useridnames(input) {
    return input.id;
}

function userlength(input, min, max) {
    const len = input.value.trim().length;

    if (len < min) {
        errormsg(input, `${useridnames(input)} must be greater than ${min} characters`);
    } else if (len > max) {
        errormsg(input, `${useridnames(input)} must be less than ${max} characters`);
    } else {
        successmsg(input);
    }
}

function confirmpasswords(password, confirmPassword) {
    if (password.value !== confirmPassword.value) {
        errormsg(confirmPassword, `${useridnames(confirmPassword)} does not match`);
    } else {
        successmsg(confirmPassword);
    }
}

function validemail(emailInput) {
    if (!isEmail.test(emailInput.value.trim())) {
        errormsg(emailInput, `${useridnames(emailInput)} is not a valid email address`);
    } else {
        successmsg(emailInput);
    }
}

function usernamealphabet(input) {
    if (!alphabet.test(input.value.trim())) {
        errormsg(input, `${useridnames(input)} must contain only letters`);
    } else {
        successmsg(input);
    }
}


if (usersname && usersemail && Password && confirmPassword) {
    [usersname, usersemail, Password, confirmPassword].forEach((input) => {
        input.addEventListener("input", function () {
            const formdetails = input.parentElement;

            formdetails.classList.remove("error-details");
            formdetails.classList.remove("success-details");

            const err = formdetails.querySelector(".err-msg");
            err.innerHTML = "";
        });
    });
}



if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        userinfo([usersname, usersemail, Password, confirmPassword]);
        userlength(usersname, 5, 15);
        userlength(Password, 5, 15);
        confirmpasswords(Password, confirmPassword);
        validemail(usersemail);
        usernamealphabet(usersname);

        // Check if any error exists
        const error = document.querySelector(".error-details");
        if (!error) {
           
            const user = {
                username: usersname.value.trim(),
                email: usersemail.value.trim(),
                password: Password.value.trim()
            };

            localStorage.setItem("userinformation", JSON.stringify(user));

            alert("Registration Successful!");
            window.location.href = "signin.html";
        }
    });
}



const signinForm = document.getElementById("signinForm");

if (signinForm) {
    signinForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const loginEmail = document.getElementById("loginEmail").value.trim();
        const loginPassword = document.getElementById("loginPassword").value.trim();

        const savedUser = JSON.parse(localStorage.getItem("userinformation"));

        if (!savedUser) {
            alert("User not found! Please signup first.");
            return;
        }

        if (loginEmail !== savedUser.email) {
            alert("Email not found!");
            return;
        }

        if (loginPassword !== savedUser.password) {
            alert("Incorrect password!");
            return;
        }

        alert("Login Successful!");

        localStorage.setItem("loggedInUser", JSON.stringify(savedUser));
        window.location.href = "userdetails.html";
    });
}



if (window.location.pathname.includes("userdetails.html")) {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!user) {
        window.location.href = "signin.html";
    } else {
        document.getElementById("showName").textContent = user.username;
        document.getElementById("showEmail").textContent = user.email;
    }

  document.getElementById("logoutBtn").addEventListener("click", () => {
   
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("userinformation");

    alert("Logged out successfully!");

  
    window.location.href = "index.html";
});

}

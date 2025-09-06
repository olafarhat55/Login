
var emailInput = document.querySelector('#emailInput')
var passInput = document.querySelector('#passInput')
var submitBtn = document.querySelector('#submitBtn')
var alertMess = document.querySelector('.alert-danger')

var registedUsers = []

if (localStorage.getItem('registerList')) {
    registedUsers = JSON.parse(localStorage.getItem('registerList'))
}

submitBtn.addEventListener('click', function () {
    var loginuser = {
        email: emailInput.value,
        pass: passInput.value
    }

    
    if (loginuser.email === '' || loginuser.pass === '') {
        alertMess.textContent = "Email and password are required"
        alertMess.classList.remove('d-none')
        return
    }

   
    for (var i = 0; i < registedUsers.length; i++) {
        if (registedUsers[i].email === loginuser.email && registedUsers[i].pass === loginuser.pass) {
            alertMess.classList.add('d-none')
            localStorage.setItem('loggedUser', JSON.stringify(registedUsers[i]))
            window.location.replace('welcome.html')
            return
        }
    }

    
    alertMess.textContent = "Incorrect email or password"
    alertMess.classList.remove('d-none')
})



function validationEmail() {
    var regexemail = /^(?:[a-z0-9!#$%&'*+\x2f=?^_`\x7b-\x7d~\x2d]+(?:\.[a-z0-9!#$%&'*+\x2f=?^_`\x7b-\x7d~\x2d]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9\x2d]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9\x2d]*[a-z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-z0-9\x2d]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])$/
    
    if (regexemail.test(emailInput.value)) {
       emailInput.classList.remove('is-invalid')
                emailInput.classList.add('is-valid')
        
    }
    else {
         emailInput.classList.remove('is-valid')
                emailInput.classList.add('is-invalid')
    }
}
    

function validationpass() {
    var regxpass = /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z]).{8,}$/;

    
    if (regxpass.test(passInput.value)) {
      passInput.classList.remove('is-invalid')
                passInput.classList.add('is-valid')
        
    }
    else {
         passInput.classList.remove('is-valid')
                passInput.classList.add('is-invalid')
    }
}

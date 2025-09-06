// register.js
var nameInput = document.querySelector('#nameInput')
var emailInput = document.querySelector('#emailInput')
var passInput = document.querySelector('#passInput')
var submitBtn = document.querySelector('#submitBtn')
var successMess = document.querySelector('#successMess')  
var errorMess = document.querySelector('#errorMess')     


var registerList = []

if (localStorage.getItem('registerList')) {
    registerList = JSON.parse(localStorage.getItem('registerList'))
}

submitBtn.addEventListener('click', function () {
    var user = {
        name: nameInput.value,
        email: emailInput.value,
        pass: passInput.value
    }

      if (user.name === "" || user.email === "" || user.pass === "") {
        errorMess.textContent = "All fields are required!"
        errorMess.classList.remove('d-none')
        successMess.classList.add('d-none')
        return
    }

    for (var i = 0; i < registerList.length; i++) {
        if (registerList[i].email === user.email) {
            errorMess.textContent = "This email is already registered!"
            errorMess.classList.remove('d-none')
            successMess.classList.add('d-none')
            return
        }
    }

   registerList.push(user)
    localStorage.setItem('registerList', JSON.stringify(registerList))

    successMess.textContent = " success"
    successMess.classList.remove('d-none')
    errorMess.classList.add('d-none')

    clear()
})

function clear() {
    nameInput.value = ''
    emailInput.value = ''
    passInput.value = ''
}


function validationName() {
    
    var regex = /^[A-Z][a-z]{3,20}$/
    
    if (regex.test(nameInput.value)) {

        nameInput.classList.remove('is-invalid')
                nameInput.classList.add('is-valid')
        
    }
    else {
         nameInput.classList.remove('is-valid')
                nameInput.classList.add('is-invalid')
    }
    

}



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
    } else {
        passInput.classList.remove('is-valid')
        passInput.classList.add('is-invalid')
    }
}



var welcomeMess = document.querySelector('#welcomMess')
var loggedUser = JSON.parse(localStorage.getItem('loggedUser'))
var logoutBtn = document.querySelector('#logoutBtn')

if (loggedUser) {
    welcomeMess.textContent = `Welcome ${loggedUser.name}`
} else {
    window.location.replace('index.html')
}

logoutBtn.addEventListener('click', function () {
    localStorage.removeItem('loggedUser')
    window.location.replace('index.html')
})

const user = document.getElementById('user')
const senha = document.getElementById('senha')
const enter = document.getElementById('enter')
const message = document.getElementById('message')

enter.addEventListener('click', () => {
    if(user.value === 'admin' && senha.value === '1234') {
        message.textContent = 'Login realizado com sucesso!'
        message.className = 'ok'
    }
    else { 
        message.textContent = 'Usuário ou senha incorretos!'
        message.className = 'error'
    }
})
async function loadAlunos() {
    const response = await fetch('alunos.json')
    const alunos = await response.json()
    
    const list = document.getElementById('listaAlunos')

    alunos.forEach(aluno => {
        const card = document.createElement('div')
        card.classList.add('card')

        card.innerHTML = `
            <div class="nome">${aluno.nome}</div>
            <div>${aluno.ano}º Ano</div>
            <div>Nota: ${aluno.nota} </div>
        `
        list.appendChild(card);
    });
}

loadAlunos();
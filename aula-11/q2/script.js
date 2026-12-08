const icons = {
    Cachorro: '🐶',
    Gato: '🐱',
    Coelho: '🐰'
};

async function loadAnimals() {
    try {
        const response = await fetch('animais.json');

        if (!response.ok) {
            throw new Error('Erro ao carregar animais.json: ' + response.status);
        }

        const animals = await response.json();
        const grid = document.getElementById('animals');

        animals.forEach(animal => {
            const isAvailable = animal.status === 'Disponível';

            const card = document.createElement('article');
            card.classList.add('card');
            if (!isAvailable) card.classList.add('adopted');

            card.innerHTML = `
                <div class="photo">
                    <img src="${animal.foto}" alt="${animal.nome}">
                    <span class="badge ${animal.tipo.toLowerCase()}">
                        ${icons[animal.tipo]} ${animal.tipo}
                    </span>
                </div>
                <div class="info">
                    <h2>${animal.nome}</h2>
                    <p class="breed">${animal.raca}</p>
                    <div class="tags">
                        <span class="tag">${animal.idade}</span>
                        <span class="tag">${animal.porte}</span>
                    </div>
                    <p class="description">${animal.descricao}</p>
                    <div class="status">
                        <span class="pill ${isAvailable ? 'available' : 'gone'}">${animal.status}</span>
                        ${animal.vacinado ? '<span class="pill vaccinated">Vacinado</span>' : ''}
                    </div>
                    <button ${isAvailable ? '' : 'disabled'}>Quero adotar</button>
                </div>
            `;

            grid.appendChild(card);
        });
    } catch (error) {
        console.error(error);
    }
}

loadAnimals();
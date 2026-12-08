async function loadTeams() {
    try {
        const response = await fetch('times.json');

        if (!response.ok) {
            throw new Error('Erro ao carregar times.json: ' + response.status);
        }

        const data = await response.json();

        const teams = data.times.map(team => ({
            ...team,
            total: team.titulos.brasileirao + team.titulos.copaDoBrasil + team.titulos.libertadores
        }));

        teams.sort((a, b) =>
            b.total - a.total ||
            b.titulos.libertadores - a.titulos.libertadores ||
            b.titulos.brasileirao - a.titulos.brasileirao
        );

        const tbody = document.getElementById('list');

        teams.forEach((team, index) => {
            const row = document.createElement('tr');

            if (index < 3) row.classList.add('top' + (index + 1));

            row.innerHTML = `
                <td class="pos">${index + 1}</td>
                <td>
                    <div class="clube">
                        <img src="${team.emblema}" alt="${team.nome}">
                        <span>${team.nome}</span>
                    </div>
                </td>
                <td>${team.titulos.brasileirao}</td>
                <td>${team.titulos.copaDoBrasil}</td>
                <td>${team.titulos.libertadores}</td>
                <td class="total">${team.total}</td>
            `;

            tbody.appendChild(row);
        });
    } catch (error) {
        console.error(error);
    }
}

loadTeams();
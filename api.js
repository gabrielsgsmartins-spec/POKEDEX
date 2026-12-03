
async function carregarCardsPorTipo(tipo, idContainer) {

    const container = document.getElementById(idContainer);

    container.innerHTML = "<p>Carregando Pokémon...</p>";

    try {

        // 1. Busca os Pokémon do tipo escolhido
        const respostaTipo = await fetch(
            `https://pokeapi.co/api/v2/type/${tipo}`
        );

        if (!respostaTipo.ok) {
            throw new Error("Erro ao buscar o tipo.");
        }

        const dadosTipo = await respostaTipo.json();

        // 2. Separa os seis primeiros Pokémon
        const seisPrimeiros = dadosTipo.pokemon.slice(0, 6);

        // 3. Busca os detalhes dos seis Pokémon simultaneamente
        const promessas = seisPrimeiros.map(async (item) => {

            const resposta = await fetch(item.pokemon.url);

            if (!resposta.ok) {
                throw new Error("Erro ao buscar Pokémon.");
            }

            return await resposta.json();
        });

        const pokemons = await Promise.all(promessas);

        // 4. Limpa a mensagem de carregamento
        container.innerHTML = "";

        // 5. Cria um card para cada Pokémon
        pokemons.forEach(pokemon => {

            const imagem = pokemon.sprites.other["official-artwork"].front_default;

            const altura = (pokemon.height / 10).toFixed(1);
            const peso = (pokemon.weight / 10).toFixed(1);

            const tipos = pokemon.types.map(item => {
                return `<span class="tipo">${item.type.name}</span>`;
            }).join("");

            const card = `
                <article class="card">

                    <h2>#${pokemon.id} ${pokemon.name}</h2>

                    <img src="${imagem}" alt="${pokemon.name}">

                    <div>
                        ${tipos}
                    </div>

                    <p>Altura: ${altura} m</p>

                    <p>Peso: ${peso} kg</p>

                    <p>HP: ${pokemon.stats.find(
                        item => item.stat.name === "hp"
                    ).base_stat}</p>

                </article>
            `;

            container.innerHTML += card;

        });

    } catch (erro) {

        container.innerHTML = `
            <p>Não foi possível carregar os Pokémon. Tente novamente.</p>
        `;

        console.error(erro);
    }
}

// Carrega os seis primeiros Pokémon do tipo Fogo
carregarCardsPorTipo("fire", "cards");

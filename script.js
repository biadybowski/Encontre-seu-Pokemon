//Declaração de variáveis
var buscarBtn = document.getElementById('BuscarBtn');
var pokemonDiv = document.getElementById('pokemon');
//Adiciona evento de clique ao botão
buscarBtn.addEventListener('click', function() {
    //Obtém o nome do Pokémon digitado pelo usuário
    var nome = document.getElementById('pokemonNome').value;
    //Faz a requisição à API do Pokémon
    fetch("https://pokeapi.co/api/v2/pokemon/" + nome)
    //Processa a resposta da API
    .then(response => {
        return response.json();
    })
    .then(data => {
        //Extrai informações relevantes do Pokémon
        var nome = data.name;
        var img = data.sprites.front_default;
        var tipo = data.types.map(typeInfo => typeInfo.type.name).join(', ');
        var altura = data.height;
        var peso = data.weight;
        var habilidades = data.abilities.map(abilityInfo => abilityInfo.ability.name).join(', ');
        //Atualiza o conteúdo da div com as informações do Pokémon
        pokemonDiv.innerHTML = `
            <h2>${nome}</h2>
            <img src="${img}" alt="${nome}">
            <p>Tipo: ${tipo}</p>
            <p>Altura: ${altura}</p>
            <p>Peso: ${peso}</p>
            <p>Habilidades: ${habilidades}</p>
        `;
    })
    //Trata erros na requisição
    .catch(error => {
        console.error("Erro ao buscar Pokemon:", error);
    });
});
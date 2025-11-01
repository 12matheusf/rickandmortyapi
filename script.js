// URL da API
const API_URL = 'https://rickandmortyapi.com/api/character';
const container = document.getElementById('personagens-container');

// 1. Função assíncrona para buscar os dados da API
async function buscarPersonagens() {
    try {
        // Uso obrigatório do fetch para consumo da API 
        const response = await fetch(API_URL);
        // Verifica se a resposta foi bem-sucedida (status 200)
        if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status}`);
        }
        // Converte a resposta para JSON
        const data = await response.json();
        
        // Chama a função para renderizar os cards
        renderizarCards(data.results); 
    } catch (error) {
        // Exibe o erro no console e na interface
        console.error("Houve um problema com a operação fetch:", error);
        container.innerHTML = `<p class="erro">Não foi possível carregar os dados dos personagens. ${error.message}</p>`;
    }
}

// 2. Função para criar e exibir os Cards dinamicamente
function renderizarCards(personagens) {
    personagens.forEach(personagem => {
        // Criação dinâmica dos elementos do CARD (DOM Manipulation) 
        const card = document.createElement('div'); // Cria o <div> do card
        card.classList.add('personagem-card'); // Adiciona classe CSS

        // Define o conteúdo interno do card
        card.innerHTML = `
            <img src="${personagem.image}" alt="${personagem.name}">
            <div class="card-info">
                <h2>${personagem.name}</h2>
                <p>Status: <span class="${personagem.status.toLowerCase()}">${personagem.status}</span></p>
                <p>Espécie: ${personagem.species}</p>
            </div>
        `;
        
        // Anexa o novo card ao container principal (obrigatório appendChild ou equivalente) 
        container.appendChild(card); // Uso do appendChild 
    });
}

// Inicia o processo de busca ao carregar o script
buscarPersonagens();
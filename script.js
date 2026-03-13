const Cadastro = document.getElementById("Hotel");
const apiURL = "http://localhost:5144/api/Hoteis";
const apiURL1 = "http://localhost:5144/api/Quartos";
const divCards = document.getElementById("cards");

async function mostrarDetalhes(hotelId) {
  const detalhesDiv = document.getElementById(`detalhes_hotel_${hotelId}`);
  if (detalhesDiv.style.display === "none") {
    detalhesDiv.style.display = "block";
    mostrarQuartos(hotelId);
  } else {
    detalhesDiv.style.display = "none";
    detalhesDiv.innerHTML = ""; //Limpa os detalhes para evitar deplicação
  }
}

async function mostrarQuartos(hotelId) {
  try {
    const response = await fetch(`${apiURL}/${hotelId}`);
    if (response.ok) {
      const hotel = await response.json();
      console.log("quatos: ", hotel.quartos);
      const detalhesDiv = document.getElementById(`detalhes_hotel_${hotelId}`);
      let quartosHTML = "<h4>Quartos:</h4>";
      hotel.quartos.forEach((quarto) => {
        quartosHTML += `<div class="quarto-card">
      <h5>Tipo: ${quarto.tipo}</h5>
      <p>Preço: R$${quarto.preco}</p>
      </div>`;
      });
      detalhesDiv.innerHTML += quartosHTML;
    }
  } catch (error) {
    console.error("Erro ao carregar quartos:", error);
  }
}

async function buscarHotel() {
  try {
    divCards.innerHTML = "";
    const resposta = await fetch(apiURL);
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }
    const dados = await resposta.json();

    dados.forEach((dado) => {
      //criar elementos HTML para exibir os dados

      let div = document.createElement("div");
      div.innerHTML = `<h2>${dado.nome}</h2>
                             <p>Nome: ${dado.nome}</p>
                             <p>Estrelas:${"⭐".repeat(dado.qtdEstrelas)}</p>
                             <p>Cidade:${dado.cidade}</p>
                             <button onclick="mostrarDetalhes(${dado.id})">Ver Detalhes</button>
                             <div id="detalhes_hotel_${dado.id}"style="display: none;">`;

      divCards.appendChild(div);
    });
  } catch (error) {
    console.log("Erro ao buscar os dados:", error);
  }
}

async function cadastrarHotel(event) {
  event.preventDefault();
  const nome = document.getElementById("nome").value;
  const cidade = document.getElementById("cidade").value;
  const qtdEstrelas = document.getElementById("qtdEstrelas").value;
  try {
    const resposta = await fetch(apiURL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nome: nome,
        cidade: cidade,
        qtdEstrelas: qtdEstrelas,
      }),
    });
    console.log("Resposta da API: ", resposta);
    if (!resposta.ok) {
      throw new Error("Erro ao cadastrar o quartos");
    }
    //const dados = await resposta.json();
    // console.log("quartos cadastrado com sucesso:", dados);
    Cadastro.reset();
    await buscarQuartos();
  } catch (error) {
    console.log("Erro ao cadastrar o quarto: ", error);
  }
}
Cadastro.addEventListener("submit", cadastrarHotel);

buscarHotel();

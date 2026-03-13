const form = document.getElementById("Quartos");
const apiURL1= "http://localhost:5144/api/Quartos";
const apiURL = "http://localhost:5144/api/Hoteis";
const divCards = document.getElementById("cards");

async function buscarQuartos() {
  try {
    divCards.innerHTML = "";
    const resposta = await fetch(apiURL1);
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }
    const dados = await resposta.json();

    dados.forEach((dado) => {
      //criar elementos HTML para exibir os dados

      let div = document.createElement("div");
      div.innerHTML = `<h2>${dado.tipo}</h2>
                            <p>Preco: ${dado.preco}</p>`;

      divCards.appendChild(div);
    });
  } catch (error) {
    console.log("Erro ao buscar os dados:", error);
  }
}

async function cadastrarQuartos(event) {
  event.preventDefault();
  const hotelId = document.getElementById("selecthoteis").value;
  const tipo = document.getElementById("tipo").value;
  const preco = document.getElementById("preco").value;
  try {
    const resposta = await fetch(apiURL1, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        hotelId: hotelId,
        tipo: tipo,
        preco: preco
      }),
    });

        if (!resposta.ok) {
            throw new Error("Erro ao cadastrar quartos");
        }

        form.reset();

        buscarQuartos();

    } catch (erro) {

        console.log("Erro:", erro);

    }

}

async function buscarHoteis() {
  try {
    const resposta = await fetch(apiURL);
    const dados = await resposta.json();

    const selecthoteis = document.getElementById("selecthoteis")

    //unica linha opicional//
    selecthoteis.innerHTML = "<option value = ''>Selecione o hotel </option>";
    dados.forEach((dado) => {
      const option = document.createElement("option");
      option.value = dado.id;
      option.textContent = dado.nome;
      selecthoteis.appendChild(option);
    });

    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }
  } catch (error) {
    console.log("Erro ao buscar os dados:", error);
  }
}

form.addEventListener("submit", cadastrarQuartos);

buscarQuartos();
buscarHoteis();
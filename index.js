const pokemon = "pikachu"; // teste depois: charizard, bulbasaur, squirtle

fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
  .then((response) => {
    if (!response.ok) {
      throw new Error("Pokémon não encontrado");
    }
    return response.json();
  })
  .then((data) => {
    const nome = data.name;
    const imgFrontal = data.sprites.front_default;
    const imgTraseira = data.sprites.back_default;
    const audio = data.cries.latest;
    const altura = data.height;
    const peso = data.weight;

    const tiposArray = data.types.map(tipo => tipo.type.name);
    const tiposTexto = tiposArray.join(", ");

    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
      <h2>${nome}</h2>
      <p><strong>Altura:</strong> ${altura}</p>
      <p><strong>Peso:</strong> ${peso}</p>
      <p><strong>Tipos:</strong> ${tiposTexto}</p>
      <img src="${imgFrontal}" alt="${nome}">
      <img src="${imgTraseira}" alt="${nome}">
      <br>
      <audio controls src="${audio}"></audio>
    `;
  })
  .catch((error) => {
    console.log(error);
  });

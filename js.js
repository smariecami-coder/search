const botoes = document.querySelectorAll(".nice2 button");
const res = document.getElementById("res");

for (const botao of botoes) {
  botao.addEventListener("click", (e) => {
    // verifica quantos elementos já existem dentro de #res
    if (res.children.length >= 5) {
      alert("Limite atingido!");
      return; // <-- para a função aqui
    }

    // cria um novo elemento se ainda não chegou no limite
    const nice = document.createElement("div");
	
	nice.classList.add("big");
    nice.textContent = "Você clicou em: " + e.target.textContent;
    nice.classList.add("resultado");

    res.appendChild(nice);
  });
}

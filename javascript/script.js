const API_URL = "http://localhost:3000/livraria";

async function listarLivros() {

    const res = await fetch(API_URL);
    const livros = await res.json();


    const tabela = document.getElementById("tabelaLivros")
    tabela.innerHTML = "";


    livros.forEach(livro => {

        tabela.innerHTML += `<tr>

            <td>${livro.id_livro}</td>
            <td>${livro.titulo}</td>
            <td>${livro.autor}</td>
            <td>${livro.anoPublicacao}</td>
            <td>${livro.disponivel}</td>

            <td>
            <button onclick="abrirEditar(${livro.id_livro}, '${livro.titulo}', '${livro.autor}', '${livro.anoPublicacao}', '${livro.disponivel}')">Editar</button>
            <button onclick="excluirLivro(${livro.id_livro})">Excluir</button>
            </td> 
        </tr>`
    });
};
listarLivros();
async function adicionarLivro() {
    const titulo = document.getElementById("tituloAdd").value;
    const autor = document.getElementById('autorAdd').value;
    const anoPublicacao = document.getElementById('anoAdd').value;
    const disponivel = document.getElementById('disponivelAdd').value;



    await fetch("http://localhost:3000/livraria", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ titulo, autor,  anoPublicacao, disponivel })
    });
    alert('Livro Adicionado Com Sucesso')
    fecharModal("modalAdicionar");
    listarLivros()
    
}

function abrirModalAdicionar() {

    document.getElementById("tituloAdd").value = "";
    document.getElementById("autorAdd").value = "";
    document.getElementById("anoAdd").value = "";
    document.getElementById("disponivelAdd").value = "";

    
    document.getElementById("modalAdicionar").style.display = "flex";

    
}


function fecharModal(id_livro) {
    document.getElementById(id_livro).style.display = "none";
    
}

function abrirEditar(id_livro, titulo, autor, anoPublicacao, disponivel) {

    document.getElementById("idEdit").value = id_livro;
    document.getElementById("tituloEdit").value = titulo;
    document.getElementById("autorEdit").value = autor;
    document.getElementById("anoEdit").value = anoPublicacao;
    document.getElementById("dispEdit").value = disponivel;

    document.getElementById('modalEditar').style.display = 'flex';
}

async function editarLivro() {

    const id_livro = document.getElementById("idEdit").value;
    const titulo = document.getElementById("tituloEdit").value;
    const autor = document.getElementById("autorEdit").value;
    const anoPublicacao = document.getElementById("anoEdit").value;
    const disponivel = document.getElementById("dispEdit").value;

    await fetch(`${API_URL}/${id_livro}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id_livro, titulo, autor, anoPublicacao, disponivel })
    });
    fecharModal("modalEditar");
    listarLivros();

}

async function excluirLivro(id_livro) {

    if (!confirm('Deseja excluir este livro?')) return;

    await fetch(`${API_URL}/${id_livro}`, {
        method: "DELETE"
    })
    listarLivros()
}





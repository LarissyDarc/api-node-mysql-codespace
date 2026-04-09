const api = "http://localhost:3000/clientes";

function cadastrar(){
    const cliente = {
        nome: document.getElementById("nome").value,
        telefone: document.getElementById("telefone").value,
        email: document.getElementById("email").value
    };

    fetch(api,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify(cliente)
    })
    .then(()=>listar());
}

function listar(){
    fetch(api)
    .then(res => res.json())
    .then(data => {
        let lista = document.getElementById("lista");
        lista.innerHTML = "";

        data.forEach(c => {
            lista.innerHTML += `
                <li>
                    ${c.nome} - ${c.telefone}
                </li>
            `;
        });
    });
}

listar();

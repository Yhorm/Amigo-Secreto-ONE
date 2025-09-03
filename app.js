
let amigos = [];

function limparCampo()
{
    let campo = document.getElementById('amigo').value = '';
}

function adicionarAmigo()
{
    let nome = document.getElementById('amigo');
    let mensagemErro = 'Por favor, insira um nome.'
    if(nome.value.trim() === '')
    {
        alert(mensagemErro);
        return;
    }

    amigos.push(nome.value);
    limparCampo();
    listarAmigos();
}

function listarAmigos()
{
    const lista = document.getElementById('listaAmigos');
    lista.textContent = '';

    for(let i = 0; i < amigos.length; i++)
        {
           const novaLista = document.createElement('li');
           novaLista.innerText = amigos[i].toString();
           lista.appendChild(novaLista);
        }    
}

function limparListaAmigos()
{
    amigos = [];
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
}

function sortearAmigo()
{
    if(amigos.length == 0)
    {
        alert('A lista de amigos está vazia. Adicione amigos para iniciar o sorteio.');
        return;
    }

    let numSorteado = Math.floor(Math.random() * amigos.length);
    let lista = document.getElementById('resultado');
    
    lista.textContent = `Parabéns, ${amigos[numSorteado]}! Você foi o amigo secreto sorteado da vez!!!`;

    limparListaAmigos();
}


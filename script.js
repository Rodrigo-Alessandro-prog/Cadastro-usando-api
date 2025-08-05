const endpoint = 'https://68913f6d447ff4f11fbc1b0a.mockapi.io/api/v1/clientes';

const form = document.querySelector('form');
const lista = document.getElementById('listaClientes');

async function carregarClientes() {
    lista.innerHTML = '';
    const res = await fetch(endpoint);
    const clientes = await res.json();
    clientes.forEach(cliente => {
        const li = document.createElement('li');
        li.textContent = `${cliente.nome} (${cliente.email}) `;
        const btnRemover = document.createElement('button');
        btnRemover.textContent = 'Remover';
        btnRemover.onclick = () => removerCliente(cliente.id);
        li.appendChild(btnRemover);
        lista.appendChild(li);
    });
}

form.onsubmit = async (e) => {
    e.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    if (!nome || !email) return;
    await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nome, email })
    });
    form.reset();
    carregarClientes();
};

async function removerCliente(id) {
    await fetch(`${endpoint}/${id}`, { method: 'DELETE' });
    carregarClientes();
}

carregarClientes();
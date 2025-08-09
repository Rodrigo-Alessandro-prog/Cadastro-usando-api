import { ClienteService } from './classe.js';
import { criarElementoCliente, validarCliente } from './utils.js';

const endpoint = 'https://68913f6d447ff4f11fbc1b0a.mockapi.io/api/v1/clientes';
const clienteService = new ClienteService(endpoint);

const form = document.querySelector('form');
const lista = document.getElementById('listaClientes');

async function renderClientes() {
  const clientes = await clienteService.listar();
  lista.innerHTML = '';
  clientes
    .sort((a, b) => a.nome.localeCompare(b.nome)) 
    .map(cliente =>
      criarElementoCliente(cliente, async (id) => {
        await clienteService.remover(id);
        renderClientes();
      })
    )
    .forEach(el => lista.appendChild(el));
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;

  if (!validarCliente(nome, email)) {
    alert('Por favor, preencha nome e e-mail.');
    return;
  }

  await clienteService.adicionar({ nome: nome.trim(), email: email.trim() });
  form.reset();
  renderClientes();
});

renderClientes();

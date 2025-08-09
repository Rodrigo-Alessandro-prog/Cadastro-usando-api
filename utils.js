export function criarElementoCliente(cliente, onRemove) {
  const li = document.createElement('li');
  li.textContent = `${cliente.nome} (${cliente.email}) `;

  const btnRemover = document.createElement('button');
  btnRemover.textContent = 'Remover';
  btnRemover.addEventListener('click', () => onRemove(cliente.id));

  li.appendChild(btnRemover);
  return li;
}

export function validarCliente(nome, email) {
  return nome.trim() !== '' && email.trim() !== '';
}

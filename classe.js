export class ClienteService {
  constructor(endpoint) {
    this.endpoint = endpoint;
  }

  async listar() {
    const res = await fetch(this.endpoint);
    return res.json();
  }

  async adicionar(cliente) {
    const res = await fetch(this.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cliente)
    });
    return res.json();
  }

  async remover(id) {
    const res = await fetch(`${this.endpoint}/${id}`, { method: 'DELETE' });
    return res.ok;
  }
}

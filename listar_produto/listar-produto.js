const apiKey = 'inv_admin_CWGlsZIL-F_yw5r4rTgVkDYI6t6dXeUhUs2H1CqOPXE';

const carrinho = new Map();

const listaProdutos = document.getElementById('lista-produtos');
const totalElement = document.getElementById('total');
const listaElement = document.getElementById('lista');

function update_carrinho_display() {
  listaElement.innerHTML = '';

  totalElement.textContent = '';
  let total = 0;
  const iter = carrinho.keys();
  let current = iter.next();
  while (!current.done) {
    const id = current.value
    const item = carrinho.get(current.value);

    const divisor = document.createElement('div');
    const itemParagraph = document.createElement('p');
    const addItemButton = document.createElement('button');
    const removeItemButton = document.createElement('button');
    divisor.appendChild(itemParagraph);
    divisor.appendChild(addItemButton);
    divisor.appendChild(removeItemButton);
    listaElement.appendChild(divisor);

    addItemButton.textContent = '+';
    addItemButton.onclick = () => { add_produto_carrinho(id, item.nome, item.preco) };
    removeItemButton.textContent = '-';
    removeItemButton.onclick = () => { remove_produto_carrinho(id) };
    itemParagraph.textContent = `${item.quantidade}x ${item.nome} - R$${item.preco}`;
    total += item.preco * item.quantidade;
    current = iter.next();
  }
  totalElement.textContent = `Total: R$${total}`;
}

function add_produto_carrinho(id, nome, preco) {
  const item = carrinho.get(id);
  if (item === undefined) carrinho.set(id, { quantidade: 1, nome, preco });
  else item.quantidade += 1;
  update_carrinho_display();
}

function remove_produto_carrinho(id) {
  const item = carrinho.get(id);
  if (item === undefined) return;
  item.quantidade -= 1;
  if (item.quantidade <= 0) carrinho.delete(id);
  update_carrinho_display();
}

function add_produto_lista(id, name, price) {
  const listItem = document.createElement('li');

  const idElement = document.createElement('p');
  const nameElement = document.createElement('p');
  const priceElement = document.createElement('p');
  const addButton = document.createElement('button');
  idElement.textContent = id;
  idElement.style.display = 'none';
  nameElement.textContent = name;
  priceElement.textContent = price;
  addButton.textContent = '+';
  addButton.onclick = () => { add_produto_carrinho(id, name, price) };
  listItem.appendChild(idElement);
  listItem.appendChild(nameElement);
  listItem.appendChild(priceElement);
  listItem.appendChild(addButton);

  listaProdutos.appendChild(listItem);
}

window.onload = async () => {
  await fetch(`http://localhost:8000/produto/${apiKey}`)
    .then(blob => blob.json()).then(json => {
      for (let i = 0; i < json.length; i++) {
        item = json[i];
        add_produto_lista(item.id, item.nome, item.preco)
      }
    })
}

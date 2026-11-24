const apiKey = 'inv_admin_CWGlsZIL-F_yw5r4rTgVkDYI6t6dXeUhUs2H1CqOPXE';

const listaProdutos = document.getElementById('lista-produtos');

function add_produto_lista( id, name, price ) {
  const listItem = document.createElement('li');

  const idElement = document.createElement('p');
  const nameElement = document.createElement('p');
  const priceElement = document.createElement('p');
  idElement.textContent = id;
  idElement.style.display = 'none';
  nameElement.textContent = name;
  priceElement.textContent = price;
  listItem.appendChild(idElement);
  listItem.appendChild(nameElement);
  listItem.appendChild(priceElement);

  listaProdutos.appendChild(listItem);
}

window.onload = async () => {
  await fetch(`http://localhost:8000/produto/${apiKey}`)
    .then(blob => blob.json()).then(json => {
      for(let i = 0; i < json.length; i++){
        item = json[i];
        add_produto_lista(item.id, item.nome, item.preco)
      }
    })
}

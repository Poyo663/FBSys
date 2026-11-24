const apiKey = 'inv_admin_CWGlsZIL-F_yw5r4rTgVkDYI6t6dXeUhUs2H1CqOPXE';

const itemForm = document.getElementById('item-form');
const itemList = document.getElementById('item-list');
const addAllButton = document.getElementById('addall-button');

function add_item_to_list(name, price) {
  const listItem = document.createElement('li');
  const innerDiv = document.createElement('div');

  const nameSlot = document.createElement('p');
  const priceSlot = document.createElement('p');
  const removeButton = document.createElement('button');
  nameSlot.textContent = name;
  priceSlot.textContent = price;
  removeButton.textContent = 'X';
  removeButton.onclick = () => {
    itemList.removeChild(listItem);
  }
  innerDiv.appendChild(nameSlot);
  innerDiv.appendChild(priceSlot);
  innerDiv.appendChild(removeButton);

  listItem.appendChild(innerDiv);
  itemList.appendChild(listItem);
}

itemForm.onsubmit = event => {
  event.preventDefault();

  const data = new FormData(itemForm);
  let iter = data.entries();
  const name = iter.next().value[1];
  const preco = iter.next().value[1];
  add_item_to_list(name, preco);
  itemForm.reset();
};

addAllButton.onclick = async () => {
  const itemsToAdd = [];
  for (item of itemList.children) {
    const itemName = item.children[0].children[0].textContent;
    const itemPrice = parseFloat(item.children[0].children[1].textContent);
    if (Number.isNaN(itemPrice))
      continue;
    itemsToAdd.push({ 'nome': itemName, 'preco': itemPrice });
    itemList.removeChild(item);
  }

  await fetch("http://localhost:8000/produto/new", {
    method: "POST",
    headers: {
      "Accept": "application/json",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ 'api_key': apiKey, 'produtos': itemsToAdd })
  });
}

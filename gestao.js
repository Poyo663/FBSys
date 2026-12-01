// gestao.js

const APIKEY = 'inv_admin_CWGlsZIL-F_yw5r4rTgVkDYI6t6dXeUhUs2H1CqOPXE';
const APIURI = 'http://localhost:8000';

// TODO: Substituir pelo GET da API de produtos
async function getProducts() {
    const flavors = (await fetch(APIURI + `/produto/${APIKEY}`).then(blob => blob.json()))
      .map(item => { return { name: item.nome, id: item.id, available: true }});
  console.log(flavors)
    return flavors;
}

async function renderCatalog() {
    const products = await getProducts();
    const tbody = document.getElementById('catalog-table-body');
    tbody.innerHTML = '';

    // Estrutura HTML pronta para cada linha da tabela do catálogo
    products.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${item.name || ''}</strong></td>
            <td>${item.category || ''}</td>
            <td>${item.tag || ''}</td>
            <td>
                <span class="badge ${item.available ? 'badge-ok' : 'badge-off'}">
                    ${item.available ? 'Disponível' : 'Esgotado'}
                </span>
            </td>
            <td style="display:flex; gap:0.4rem;">
                <button class="btn btn-outline btn-sm" onclick="toggleProductStatus('${item.id || ''}')">
                    ${item.available ? 'Pausar' : 'Ativar'}
                </button>
                <button class="btn btn-outline btn-sm" style="color:#DC2626;" onclick="removeProduct('${item.id || ''}')">
                    Excluir
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

async function addProduct(event) {
    event.preventDefault();
    const name = document.getElementById('prod-name').value.trim();
    const category = document.getElementById('prod-category').value;
    const tag = document.getElementById('prod-tag').value.trim();

    if (!name || !tag) return;

    const payload = {
        api_key: APIKEY,
        produtos: [
          {
            nome: name,
            preco: 4.99
          }
        ]
        // category,
        // tag,
        // available: true
    };

    // TODO: Enviar `payload` via POST para a API de produtos
    await fetch(APIURI + '/produto/new/', {
      method: 'POST',
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload)
    });

    document.getElementById('product-form').reset();
    await renderCatalog();
}

async function toggleProductStatus(id) {
    // TODO: Enviar PATCH/PUT para alterar status do produto na API
    await renderCatalog();
}

async function removeProduct(id) {
    const produto = await fetch(APIURI + '/produto/delete', {
      method: 'POST',
      headers: {
        "Accept": "application/json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ api_key: APIKEY, id })
    }).then(blob => blob.json());
    await renderCatalog();
}

async function updateAnalyticsPeriod() {
    const period = document.getElementById('period-filter').value;

    // TODO: Buscar métricas e gráficos da API filtrando por `period`
    const data = {
        revenue: '',
        revenueSub: '',
        orders: '',
        ordersSub: '',
        ticket: '',
        ticketSub: '',
        topFlavor: '',
        topFlavorSub: '',
        flavors: [],
        hours: []
    };

    document.getElementById('kpi-revenue').innerText = data.revenue;
    document.getElementById('kpi-revenue-sub').innerText = data.revenueSub;

    document.getElementById('kpi-orders').innerText = data.orders;
    document.getElementById('kpi-orders-sub').innerText = data.ordersSub;

    document.getElementById('kpi-ticket').innerText = data.ticket;
    document.getElementById('kpi-ticket-sub').innerText = data.ticketSub;

    document.getElementById('kpi-top-flavor').innerText = data.topFlavor;
    document.getElementById('kpi-top-flavor-sub').innerText = data.topFlavorSub;

    // Estrutura HTML pronta para o Gráfico de Sabores
    const flavorsChart = document.getElementById('flavors-chart');
    flavorsChart.innerHTML = data.flavors.map(f => `
        <div class="bar-row">
            <div class="bar-info">
                <span>${f.name || ''}</span>
                <span>${f.pct ?? 0}%</span>
            </div>
            <div class="bar-track">
                <div class="bar-fill ${f.style || ''}" style="width: ${f.pct ?? 0}%"></div>
            </div>
        </div>
    `).join('');

    // Estrutura HTML pronta para o Gráfico de Horários
    const hoursChart = document.getElementById('hours-chart');
    hoursChart.innerHTML = data.hours.map(h => `
        <div class="hour-col">
            <div class="hour-bar ${h.peak ? 'peak' : ''}" style="height: ${h.value ?? 0}%" title="${h.value ?? 0}% da capacidade"></div>
            <span class="hour-label">${h.label || ''}</span>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    renderCatalog();
    updateAnalyticsPeriod();
});

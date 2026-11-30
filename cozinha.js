// cozinha.js

// TODO: Substituir pelo GET da API de pedidos em aberto
async function getOrders() {
    const orders = []; // Resposta da API: lista de pedidos
    return orders;
}

// TODO: Substituir pelo GET da API de produtos
async function getProducts() {
    const products = []; // Resposta da API: lista de produtos
    return products;
}

async function renderKanban() {
    const orders = await getOrders();
    const cols = {
        recebido: document.getElementById('list-recebido'),
        preparo: document.getElementById('list-preparo'),
        pronto: document.getElementById('list-pronto')
    };

    Object.values(cols).forEach(el => el.innerHTML = '');

    const counts = { recebido: 0, preparo: 0, pronto: 0 };

    // Estrutura HTML pronta para cada ticket vindo da API
    orders.forEach(order => {
        if (!cols[order.status]) return;
        counts[order.status]++;

        const isDelayed = (order.minutesAgo || 0) >= 6 && order.status !== 'pronto';
        const ticket = document.createElement('div');
        ticket.className = `order-ticket ${isDelayed ? 'delayed' : ''}`;

        let actionButton = '';
        if (order.status === 'recebido') {
            actionButton = `<button class="btn btn-primary btn-sm" onclick="advanceOrder('${order.id || ''}', 'preparo')">Iniciar Preparo</button>`;
        } else if (order.status === 'preparo') {
            actionButton = `<button class="btn btn-mint btn-sm" onclick="advanceOrder('${order.id || ''}', 'pronto')">Marcar Pronto</button>`;
        } else if (order.status === 'pronto') {
            actionButton = `<button class="btn btn-choco btn-sm" onclick="advanceOrder('${order.id || ''}', 'entregue')">Concluir Entrega</button>`;
        }

        ticket.innerHTML = `
            <div class="ticket-top">
                <span class="ticket-id">Pedido #${order.id || ''}</span>
                <span class="ticket-time">${order.minutesAgo ?? ''} min</span>
            </div>
            <div class="ticket-customer">${order.customer || ''}</div>
            <div class="ticket-items">
                <div><strong>Base:</strong> ${order.container || ''}</div>
                <div><strong>Sabores:</strong> ${order.flavors ? order.flavors.join(', ') : ''}</div>
                <div><strong>Extras:</strong> ${order.toppings && order.toppings.length ? order.toppings.join(', ') : 'Sem adicionais'}</div>
            </div>
            <div class="ticket-actions">
                ${actionButton}
            </div>
        `;

        cols[order.status].appendChild(ticket);
    });

    document.getElementById('count-recebido').innerText = counts.recebido;
    document.getElementById('count-preparo').innerText = counts.preparo;
    document.getElementById('count-pronto').innerText = counts.pronto;
}

async function advanceOrder(orderId, nextStatus) {
    // TODO: Enviar PATCH/PUT para atualizar o status do pedido na API
    await renderKanban();
}

async function renderQuickStock() {
    const products = await getProducts();
    const container = document.getElementById('quick-stock-list');
    container.innerHTML = '';

    // Estrutura HTML pronta para cada item de disponibilidade na vitrine
    products.forEach(item => {
        const div = document.createElement('div');
        div.className = `stock-item ${item.available ? '' : 'out'}`;
        div.innerHTML = `
            <span>${item.name || ''}</span>
            <button class="toggle-btn" onclick="toggleAvailability('${item.id || ''}')">
                ${item.available ? 'Disponível' : 'Esgotado'}
            </button>
        `;
        container.appendChild(div);
    });
}

async function toggleAvailability(id) {
    // TODO: Enviar PATCH/PUT para alternar disponibilidade do produto na API
    await renderQuickStock();
}

document.addEventListener('DOMContentLoaded', () => {
    renderKanban();
    renderQuickStock();
});
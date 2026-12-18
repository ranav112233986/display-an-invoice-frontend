document.addEventListener('DOMContentLoaded', async () => {
    const container = document.getElementById('invoice-container');
    const apiBaseUrl = window.INVOICE_API_BASE_URL || 'http://localhost:5080';

    try {
        const response = await fetch(`${apiBaseUrl}/api/invoice`);
        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }

        const invoice = await response.json();
        container.replaceChildren();

        const customer = document.createElement('p');
        customer.textContent = `Customer: ${invoice.customerName}`;
        container.appendChild(customer);

        const list = document.createElement('ul');
        invoice.items.forEach(item => {
            const listItem = document.createElement('li');
            listItem.textContent = `${item.name} - $${Number(item.price).toFixed(2)}`;
            list.appendChild(listItem);
        });
        container.appendChild(list);
    } catch (error) {
        console.error('Failed to load invoice:', error);
        container.textContent = 'Failed to load invoice.';
    }
});

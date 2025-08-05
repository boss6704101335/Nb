async function loadProducts() {
    const res = await fetch('https://fakestoreapi.com/products');
    const products = await res.json();
    renderProducts(products);
    renderChart(products);
}

function renderProducts(products) {
    const container = document.getElementById('product-list');
    container.innerHTML = products.map(p => `
    <div class="product">
      <img src="${p.image}" alt="${p.title}">
      <h4>${p.title}</h4>
      <p>${p.category}</p>
      <p>${p.price} USD</p>
    </div>
  `).join('');
}

function renderChart(products) {
    const grouped = _.groupBy(products, 'category');
    const labels = Object.keys(grouped);
    const counts = labels.map(label => grouped[label].length);

    new Chart(document.getElementById('categoryChart'), {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'จำนวนสินค้า',
                data: counts,
                backgroundColor: 'rgba(54, 162, 235, 0.6)'
            }]
        },
        options: {
            responsive: true
        }
    });
}

loadProducts();

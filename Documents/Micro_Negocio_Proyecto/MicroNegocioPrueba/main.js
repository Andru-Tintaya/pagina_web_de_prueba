/* === LOGICA DE INTERACTIVIDAD === */

document.addEventListener('DOMContentLoaded', () => {
    console.log("Sistema MiZona Iniciado...");

    // 1. Inicializar Gráfico si estamos en el Dashboard
    const chartCanvas = document.getElementById('salesChart');
    if (chartCanvas) {
        renderDashboardChart(chartCanvas);
    }

    // 2. Manejo de botones de WhatsApp (Simulación)
    const whatsappButtons = document.querySelectorAll('.btn-whatsapp');
    whatsappButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const productName = e.target.parentElement.querySelector('h4').innerText;
            alert(`Redirigiendo a WhatsApp...\nMensaje: "Hola, me interesa el producto: ${productName}"`);
        });
    });

    // 3. Buscador simple (Efecto visual)
    const searchBtn = document.querySelector('.search-box button');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const query = document.querySelector('.search-box input').value;
            if(query) {
                alert(`Buscando: ${query}... (Aquí Flask filtraría la base de datos)`);
            }
        });
    }
});

/* Función para crear el gráfico profesional */
function renderDashboardChart(canvas) {
    const ctx = canvas.getContext('2d');
    
    // Usamos Chart.js (la librería que linkeamos en el HTML)
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom'],
            datasets: [{
                label: 'Interacciones de Clientes',
                data: [65, 59, 80, 81, 56, 95, 120],
                fill: true,
                borderColor: '#334155', // Plomo oscuro
                backgroundColor: 'rgba(51, 65, 85, 0.1)', // Sombra plomo
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 5,
                pointBackgroundColor: '#334155'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
                x: { grid: { display: false } }
            }
        }
    });
}
// Admin Dashboard Charts Initialization
document.addEventListener('DOMContentLoaded', () => {
    // 1. Condition Pie Chart
    const pieCtx = document.getElementById('conditionPieChart')?.getContext('2d');
    if (pieCtx) {
        new Chart(pieCtx, {
            type: 'pie',
            data: {
                labels: ['Good Condition', 'Maintenance Due', 'Critical Alert'],
                datasets: [{
                    data: [70, 20, 10],
                    backgroundColor: [
                        '#055A30', // status-passed-text
                        '#3730A3', // status-maint-text
                        '#991B1B'  // status-alert-text
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: getComputedStyle(document.body).getPropertyValue('--text-dark').trim()
                        }
                    }
                }
            }
        });
    }

    // 2. Activity Line Chart
    const lineCtx = document.getElementById('activityLineChart')?.getContext('2d');
    if (lineCtx) {
        new Chart(lineCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Inspections Completed',
                    data: [12, 19, 15, 25, 22, 10, 8],
                    borderColor: '#0B3E2F',
                    backgroundColor: 'rgba(11, 62, 47, 0.1)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: getComputedStyle(document.body).getPropertyValue('--text-dark').trim()
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0,0,0,0.05)' },
                        ticks: { color: getComputedStyle(document.body).getPropertyValue('--text-muted').trim() }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: getComputedStyle(document.body).getPropertyValue('--text-muted').trim() }
                    }
                }
            }
        });
    }
});

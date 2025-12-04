document.addEventListener('DOMContentLoaded', function () {
	const ctx = document.getElementById('referendumChart');
	if (ctx && typeof Chart !== 'undefined') {
		const yes = 91.8;
		const no = 8.2;
		new Chart(ctx, {
			type: 'doughnut',
			data: {
				labels: ['Sí', 'No'],
				datasets: [{
					data: [yes, no],
					backgroundColor: ['#c82333', '#f7b500'],
					hoverOffset: 8,
					borderWidth: 0
				}]
			},
			options: {
				cutout: '60%',
				plugins: {
					legend: { display: false },
					tooltip: {
						callbacks: {
							label: function(context) {
								const label = context.label || '';
								const value = context.parsed || 0;
								return `${label}: ${value}%`;
							}
						}
					}
				},
				responsive: true,
				maintainAspectRatio: false
			}
		});
		const yesElem = document.querySelector('.legend .yes .value');
		const noElem = document.querySelector('.legend .no .value');
		if (yesElem) yesElem.textContent = `${yes}%`;
		if (noElem) noElem.textContent = `${no}%`;
	}
});
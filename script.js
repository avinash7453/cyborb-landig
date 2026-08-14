document.addEventListener('DOMContentLoaded', () => {
    // Modal Interaction Handlers
    const modal = document.getElementById('deploy-modal');
    const ctaHero = document.getElementById('cta-trigger-hero');
    const ctaNav = document.getElementById('cta-trigger-nav');
    const modalClose = document.getElementById('modal-close');
    const deployForm = document.getElementById('deploy-form');
    const formSuccess = document.getElementById('form-success');

    function toggleModal() {
        modal.classList.toggle('active');
    }

    ctaHero.addEventListener('click', toggleModal);
    ctaNav.addEventListener('click', toggleModal);
    modalClose.addEventListener('click', toggleModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            toggleModal();
        }
    });

    // Handle Form Submission with Simulated Cyber Response
    deployForm.addEventListener('submit', (e) => {
        e.preventDefault();
        deployForm.classList.add('hidden');
        formSuccess.classList.remove('hidden');

        // Reset after 4 seconds
        setTimeout(() => {
            modal.classList.remove('active');
            deployForm.reset();
            deployForm.classList.remove('hidden');
            formSuccess.classList.add('hidden');
        }, 4000);
    });

    // Dynamic Telemetry Fluctuations (Live Metrics Simulation)
    const latencyVal = document.getElementById('latency-val');
    const syncVal = document.getElementById('sync-val');

    setInterval(() => {
        const randomLatency = (0.10 + Math.random() * 0.08).toFixed(2);
        const randomSync = (99.5 + Math.random() * 0.4).toFixed(1);
        
        latencyVal.textContent = `${randomLatency}ms`;
        syncVal.textContent = `${randomSync}%`;
    }, 3000);

    // Live Terminal Log Simulator
    const terminalOutput = document.getElementById('terminal-output');
    const logs = [
        "> checking neural firewall stability...",
        "> bandwidth allocation optimized to 99.8%",
        "> packet loss rate: 0.0001%",
        "> optical node synchronization verified",
        "> standby for quantum encryption handshake..."
    ];

    let logIndex = 0;
    setInterval(() => {
        if (logIndex < logs.length) {
            const p = document.createElement('p');
            p.textContent = logs[logIndex];
            terminalOutput.appendChild(p);
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
            logIndex++;
        }
    }, 5000);
});

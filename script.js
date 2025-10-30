document.addEventListener('DOMContentLoaded', () => {
    const giocatoriInput = document.getElementById('giocatoriInput');
    const generaSquadreBtn = document.getElementById('generaSquadreBtn');
    const copiaSquadreBtn = document.getElementById('copiaSquadreBtn');
    const outputContainer = document.getElementById('outputContainer');
    const squadraGialliList = document.getElementById('squadraGialliList');
    const squadraBluList = document.getElementById('squadraBluList');
    const copiaMessaggio = document.getElementById('copiaMessaggio');
    const slotOverlay = document.getElementById('slotOverlay');
    const slotReels = document.getElementById('slotReels');

    // Funzione per generare squadre
    function generaSquadre() {
        // 1. Pulizia e Preparazione
        squadraGialliList.innerHTML = '';
        squadraBluList.innerHTML = '';
        copiaMessaggio.classList.add('hidden');
        outputContainer.classList.add('hidden');

        // Ottiene e pulisce i nomi, rimuovendo le righe vuote
        const nomi = giocatoriInput.value
            .split('\n')
            .map(nome => nome.trim())
            .filter(nome => nome.length > 0);

        // Verifica il numero di giocatori (deve essere 10)
        if (nomi.length !== 10) {
            alert(`Devi inserire esattamente 10 nomi (trovati: ${nomi.length}).`);
            return;
        }

        // 2. Mescola i nomi (Algoritmo Fisher-Yates)
        for (let i = nomi.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [nomi[i], nomi[j]] = [nomi[j], nomi[i]];
        }

        // 3. Avvia Animazione Slot Machine
        slotReels.innerHTML = '';
        nomi.forEach((nome, index) => {
            const reelWrapper = document.createElement('div');
            reelWrapper.className = 'reel-wrapper';

            const reel = document.createElement('div');
            reel.className = 'reel';

            // Crea un ciclo di 20 nomi casuali + il nome finale
            const spinningNames = [];
            for (let k
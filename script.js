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

        // Ottiene e pulisce i nomi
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
            for (let k = 0; k < 20; k++) {
                // Scegli un nome casuale tra i 10
                const randomName = nomi[Math.floor(Math.random() * 10)];
                spinningNames.push(randomName);
            }
            spinningNames.push(nome); // Aggiunge il nome che deve essere selezionato

            spinningNames.forEach(n => {
                const item = document.createElement('div');
                item.className = 'reel-item';
                item.textContent = n;
                reel.appendChild(item);
            });

            reelWrapper.appendChild(reel);
            slotReels.appendChild(reelWrapper);
        });

        slotOverlay.classList.remove('hidden');

        // 4. Esegue l'Animazione
        let stopCount = 0;
        nomi.forEach((nome, index) => {
            const reel = slotReels.children[index].querySelector('.reel');
            const totalItems = reel.children.length;
            const itemHeight = reel.children[0].offsetHeight;

            // Calcola la distanza per atterrare sull'ultimo elemento (il nome selezionato)
            const finalPosition = (totalItems - 1) * itemHeight; 
            
            // Ritardo progressivo per ogni 'slot'
            setTimeout(() => {
                // Applica l'animazione 
                reel.style.transition = `transform ${3 + index * 0.1}s cubic-bezier(0.1, 0.3, 0.4, 1)`;
                reel.style.transform = `translateY(-${finalPosition}px)`;
            }, 100 + index * 200); 

            // Funzione per l'atterraggio finale e la visualizzazione delle squadre
            setTimeout(() => {
                stopCount++;
                if (stopCount === nomi.length) {
                    // Tutte le slot hanno finito di girare
                    setTimeout(visualizzaSquadre, 1500); // Attendi un po' prima di visualizzare l'output
                }
            }, 100 + index * 200 + (3 + index * 0.1) * 1000);
        });
        
        // Funzione che visualizza l'output dopo l'animazione
        function visualizzaSquadre() {
            slotOverlay.classList.add('hidden');
            
            // 5. Assegna i nomi alle liste
            nomi.forEach((nome, index) => {
                const li = document.createElement('li');
                li.textContent = nome;

                if (index % 2 === 0) {
                    squadraGialliList.appendChild(li);
                } else {
                    squadraBluList.appendChild(li);
                }
            });

            // 6. Visualizza l'Output
            outputContainer.classList.remove('hidden');
        }
    }

    // Funzione per copiare l'output
    function copiaSquadre() {
        const squadraGialli = Array.from(squadraGialliList.children).map(li => li.textContent).join('\n');
        const squadraBlu = Array.from(squadraBluList.children).map(li => li.textContent).join('\n');

        const testoDaCopiare = `Squadra GIALLI 🟡:\n${squadraGialli}\n\nSquadra BLU 🔵:\n${squadraBlu}`;

        // Utilizza l'API di navigazione per copiare
        navigator.clipboard.writeText(testoDaCopiare).then(() => {
            copiaMessaggio.classList.remove('hidden');
            setTimeout(() => {
                copiaMessaggio.classList.add('hidden');
            }, 3000);
        }).catch(err => {
            alert('Impossibile copiare il testo: ' + err);
        });
    }

    // Event Listeners
    generaSquadreBtn.addEventListener('click', generaSquadre);
    copiaSquadreBtn.addEventListener('click', copiaSquadre);

    // Gestione della persistenza del Service Worker (PWA)
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.ready.then(registration => {
            console.log('Service Worker pronto per il funzionamento PWA.', registration.scope);
        });
    }
});

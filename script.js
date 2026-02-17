const smallCups = document.querySelectorAll('.cubo-small');
const liters = document.getElementById('liters');
const porcentage = document.getElementById('porcentage');
const restante = document.getElementById('restante');

updateBigCup();

smallCups.forEach((cup, idx) => {
    cup.addEventListener('click', () => highlightCups(idx));
});

function highlightCups(idx) {

    if (smallCups[idx].classList.contains('full') && !smallCups[idx].nextElementSibling?.classList.contains('full')) {
        idx--;
    }

    smallCups.forEach((cup, idx2) => {
        if (idx2 <= idx) {
            cup.classList.add('full');
        } else {
            cup.classList.remove('full');
        }
    });

    updateBigCup();
}

function updateBigCup() {
    const fullCups = document.querySelectorAll('.cubo-small.full').length;
    const totalCups = smallCups.length;

    if (fullCups === 0) {
        porcentage.style.visibility = 'hidden';
        porcentage.style.height = 0;
    } else {
        porcentage.style.visibility = 'visible';
        porcentage.style.height = `${(fullCups / totalCups) * 330}px`;
        porcentage.innerText = `${(fullCups / totalCups) * 100}%`;
    }

    if (fullCups === totalCups) {
        restante.style.visibility = 'hidden';
        restante.style.height = 0;
    } else {
        restante.style.visibility = 'visible';
      
        liters.innerText = `${2 - (250 * fullCups / 1000)}L`;
    }
}
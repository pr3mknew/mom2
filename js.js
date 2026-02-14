function startValentineSequence() {
    const container = document.getElementById('image-container');
    const sorryContainer = document.getElementById('sorry-container');
    const finalText = document.getElementById('final-text');

    // 1️⃣ Show cat.gif
    const catImage = new Image();
    catImage.src = 'cat.gif';
    catImage.alt = 'Cat';
    container.appendChild(catImage);

    // 2️⃣ After 2s → cat-heart.gif
    setTimeout(() => {
        container.innerHTML = '';

        const catHeart = new Image();
        catHeart.src = 'cat-heart.gif';
        catHeart.alt = 'Cat Heart';
        container.appendChild(catHeart);

        // 3️⃣ After 2s → sorry GIF
        setTimeout(() => {
            container.innerHTML = ''; // ✅ fixed name
            sorryContainer.classList.add('show'); // fade in

            // 4️⃣ After 2s → final text + hearts
            setTimeout(() => {
               finalText.classList.add('show');
                createMagicalHearts();
            }, 2000);

        }, 2000);

    }, 2000);
}

function createMagicalHearts() {
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '❤️';
        heart.classList.add('heart');

        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = (Math.random() * 40 + 20) + 'px';
        heart.style.animationDuration = (Math.random() * 6 + 6) + 's';
        heart.style.setProperty('--drift', (Math.random() - 0.5) * 100 + 'px');

        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 12000);
    }

    setTimeout(createMagicalHearts, 2000);
}

window.onload = startValentineSequence;

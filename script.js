document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const giftBox = document.getElementById('giftBox');
    const nameInputContainer = document.getElementById('nameInputContainer');
    const nameInput = document.getElementById('nameInput');
    const nameSubmit = document.getElementById('nameSubmit');
    
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const step3 = document.getElementById('step3');
    const step4 = document.getElementById('step4');
    
    const displayName = document.getElementById('displayName');
    const continueBtn = document.getElementById('continueBtn');
    
    const emojiContainer = document.getElementById('emojiContainer');
    const typingText = document.getElementById('typingText');
    const photoGallery = document.getElementById('photoGallery');

    // State Variables
    let friendName = '';
    const emojis = ['🎂', '🎉', '🎈', '🎁', '🥳', '🙌', '✨', '💖'];
    let poppedCount = 0;

    const messages = [
        "Do you know what makes today extra special?",
        "It's your birthday!",
        "Today, I wish your day is filled with laughter, love, and unforgettable moments.",
        "Remember, you deserve every happiness in the world. Celebrate big and enjoy every moment! 💕"
    ];

    // Fire confetti function
    const fireConfetti = () => {
        confetti({
            particleCount: 150,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#ff007f', '#ff7ebb', '#ffffff', '#fa8231', '#fbc531']
        });
    };

    // Step 1: Open gift box
    giftBox.addEventListener('click', () => {
        giftBox.classList.add('opened');
        giftBox.style.pointerEvents = 'none';
        
        // Sprinkle a little confetti from the box
        confetti({
            particleCount: 50,
            spread: 60,
            origin: { y: 0.5 },
            colors: ['#fbc531', '#ff007f']
        });

        setTimeout(() => {
            document.querySelector('.click-text').style.display = 'none';
            nameInputContainer.classList.remove('d-none');
            nameInput.focus();
        }, 600);
    });

    // Submit name on Enter or click
    nameSubmit.addEventListener('click', handleNameSubmit);
    nameInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') handleNameSubmit();
    });

    function handleNameSubmit() {
        const val = nameInput.value.trim();
        if(val) {
            friendName = val;
            displayName.innerText = friendName;
            goToStep(step1, step2);
            fireConfetti();
        }
    }

    // Continue button
    continueBtn.addEventListener('click', () => {
        goToStep(step2, step3);
        setupEmojis();
    });

    // Transition between steps
    function goToStep(current, next) {
        current.classList.remove('active');
        current.classList.add('hidden');
        setTimeout(() => {
            next.classList.remove('hidden');
            next.classList.add('active');
        }, 800);
    }

    // Setup Emojis Step
    function setupEmojis() {
        emojiContainer.innerHTML = '';
        poppedCount = 0;
        emojis.forEach((emj, i) => {
            const btn = document.createElement('div');
            btn.className = 'emoji-btn';
            btn.innerText = emj;
            // random slight rotation for organic feel
            btn.style.transform = `rotate(${Math.random() * 30 - 15}deg)`;
            
            btn.addEventListener('click', (e) => {
                btn.classList.add('popped');
                poppedCount++;
                
                const rect = btn.getBoundingClientRect();
                const x = (rect.left + rect.width / 2) / window.innerWidth;
                const y = (rect.top + rect.height / 2) / window.innerHeight;

                confetti({
                    particleCount: 40,
                    spread: 50,
                    origin: { x, y }
                });
                
                if (poppedCount === emojis.length) {
                    setTimeout(() => {
                        goToStep(step3, step4);
                        startTypingEffect();
                    }, 1200);
                }
            });
            emojiContainer.appendChild(btn);
        });
    }

    // Typing Effect
    async function startTypingEffect() {
        typingText.innerHTML = '';
        
        for (let i = 0; i < messages.length; i++) {
            const p = document.createElement('p');
            p.style.marginBottom = "20px";
            p.style.opacity = "0.9";
            if (i === 1) { // "It's your birthday!"
                p.style.fontSize = "3rem";
                p.style.fontWeight = "600";
                p.style.color = "var(--accent-light)";
                p.style.fontFamily = "'Dancing Script', cursive";
            }
            typingText.appendChild(p);
            
            await typeSentence(messages[i], p);
            await sleep(900); // pause between sentences
        }
        
        // After typing, show button
        setTimeout(() => {
            const showPhotosBtn = document.getElementById('showPhotosBtn');
            const step5 = document.getElementById('step5');
            showPhotosBtn.classList.remove('d-none');
            
            showPhotosBtn.addEventListener('click', () => {
                goToStep(step4, step5);
                
                const endConfetti = setInterval(() => {
                    confetti({
                        particleCount: 20,
                        spread: 120,
                        origin: { y: 0 },
                        colors: ['#ff007f', '#ff7ebb', '#ffffff', '#fbc531']
                    });
                }, 1000);
                setTimeout(() => clearInterval(endConfetti), 15000);
            }, { once: true });
        }, 500);
    }



    function typeSentence(text, element) {
        return new Promise(resolve => {
            let i = 0;
            const iv = setInterval(() => {
                element.innerHTML += text.charAt(i);
                i++;
                if (i >= text.length) {
                    clearInterval(iv);
                    resolve();
                }
            }, 55); // Typing speed
        });
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
});

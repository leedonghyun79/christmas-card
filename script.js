document.addEventListener('DOMContentLoaded', () => {
    // Snowfall effect
    const snowContainer = document.querySelector('.snow-container');
    const createSnowflake = () => {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.innerHTML = '❄';
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = Math.random() * 3 + 2 + 's';
        snowflake.style.opacity = Math.random();
        snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';
        
        snowContainer.appendChild(snowflake);

        setTimeout(() => {
            snowflake.remove();
        }, 5000);
    };

    setInterval(createSnowflake, 100);

    // Card functionality
    const sendBtn = document.getElementById('sendBtn');
    const messageInput = document.getElementById('messageInput');
    const modal = document.getElementById('resultModal');
    const closeBtn = document.querySelector('.close');
    const shareLink = document.getElementById('shareLink');
    const copyBtn = document.getElementById('copyBtn');

    // Check for query param to show message
    const urlParams = new URLSearchParams(window.location.search);
    const receivedMessage = urlParams.get('msg');

    if (receivedMessage) {
        document.querySelector('.card h2').textContent = "You received a card! 🎄";
        messageInput.value = decodeURIComponent(receivedMessage);
        messageInput.setAttribute('readonly', true);
        sendBtn.textContent = "Create Your Own";
        sendBtn.onclick = () => {
             window.location.href = window.location.pathname;
        };
    } else {
        sendBtn.addEventListener('click', () => {
            const message = messageInput.value.trim();
            if (!message) {
                alert("Please write a message first! 🎅");
                return;
            }

            const encodedMessage = encodeURIComponent(message);
            const fullUrl = `${window.location.protocol}//${window.location.host}${window.location.pathname}?msg=${encodedMessage}`;
            
            shareLink.textContent = fullUrl;
            modal.classList.remove('hidden');
        });
    }

    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(shareLink.textContent).then(() => {
            const originalText = copyBtn.textContent;
            copyBtn.textContent = "Copied! ✨";
            setTimeout(() => {
                copyBtn.textContent = originalText;
            }, 2000);
        });
    });
});

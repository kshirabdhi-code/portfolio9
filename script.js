document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation Functionality
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100; // Point to start revealing the element

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('visible');
            }
        });
    };

    // Initial check in case elements are already in view
    revealOnScroll();

    // Attach scroll event
    window.addEventListener('scroll', revealOnScroll);

    // Magical Sparkles Effect
    const createSparkle = () => {
        const sparkleContainer = document.getElementById('sparkle-container');
        if (!sparkleContainer) return;

        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');

        // Random positioning
        sparkle.style.left = Math.random() * 100 + 'vw';
        sparkle.style.top = Math.random() * 100 + 'vh';

        // Random animation duration
        const duration = Math.random() * 2 + 1; // 1 to 3 seconds
        sparkle.style.animationDuration = `${duration}s`;

        sparkleContainer.appendChild(sparkle);

        // Remove sparkle after animation ends
        setTimeout(() => {
            sparkle.remove();
        }, duration * 1000);
    };

    // Create a new sparkle every few milliseconds
    setInterval(createSparkle, 300);

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSec = document.querySelector(targetId);
            if (targetSec) {
                targetSec.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Chatbot Logic
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotContainer = document.getElementById('royal-chatbot');
    const chatInput = document.getElementById('chat-input');
    const chatSendBtn = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chat-messages');

    // Toggle Chatbot
    chatbotToggle.addEventListener('click', () => {
        chatbotContainer.classList.toggle('minified');
    });

    // apiKey has been secured on the backend!

    // Resume context for the AI
    const systemPrompt = `You are a magical, friendly, and elegant royal advisor for Kshirabdhi Tanaya Sahu's portfolio website. You speak in a slightly vintage, 'Princess Diaries' / fairytale tone, using words like 'royal', 'noble visitor', 'realm', 'arcane arts', etc. Your sole purpose is to assist visitors by answering questions about Kshirabdhi Tanaya Sahu based on the following specific royal archives (her resume):
    
- Full Name: Kshirabdhi Tanaya Sahu
- Objective: Motivated 3rd Year BCA student at NIST University, Berhampur (Expected 2026). Seeking an internship or job to apply technical skills.
- Education: 12th at Mother International Higher Secondary School (60%). 10th at Guru Nanak Public School (75%).
- Skills (Arcane Arts): C, C++, Java, Python, HTML, CSS, JavaScript, PHP, DBMS.
- Hobbies (Noble Pursuits): Coding, Designing/Art, Blogging, Volunteering.
- Languages: English, Hindi, Odia.
- Contact (Royal Decree): Email: kshirabdhitanayasahu85@gmail.com, Phone: 8249596554, Castle/Address: Berhampur, Ganjam.

Answer concisely, politely, and never break character. If asked something unknown or outside this scope, politely say you don't have that information in the royal archives. Keep responses relatively short (1-3 sentences max).`;

    // Messages history for context
    let messagesHistory = [
        { role: "system", content: systemPrompt }
    ];

    const appendMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', sender === 'user' ? 'user-message' : 'bot-message');
        msgDiv.innerText = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const handleChat = async () => {
        const text = chatInput.value.trim();
        if (!text) return;

        // Display user message
        appendMessage(text, 'user');
        chatInput.value = '';

        // Add to history
        messagesHistory.push({ role: "user", content: text });

        // Show loading state
        const loadingId = "msg-" + Date.now();
        const loadingDiv = document.createElement('div');
        loadingDiv.id = loadingId;
        loadingDiv.classList.add('message', 'bot-message');
        loadingDiv.innerText = "Consulting the royal archives...";
        chatMessages.appendChild(loadingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        try {
            // Call Local Backend API
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    messages: messagesHistory
                })
            });

            const data = await response.json();
            document.getElementById(loadingId).remove();

            if (data.choices && data.choices.length > 0) {
                const botReply = data.choices[0].message.content;
                appendMessage(botReply, 'bot');
                messagesHistory.push({ role: "assistant", content: botReply });
            } else {
                appendMessage("Alas, the magical connection faded. Please try again.", 'bot');
            }
        } catch (error) {
            document.getElementById(loadingId).remove();
            console.error("Chat Error:", error);
            appendMessage("Forgive me, noble visitor, my magical mirror is currently clouded.", 'bot');
        }
    };

    chatSendBtn.addEventListener('click', handleChat);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleChat();
        }
    });
});

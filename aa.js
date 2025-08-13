const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');

// Fake AI responses
const botResponses = [
  "Hello! How can I help you today?",
  "I'm just a demo chatbot.",
  "That's interesting!",
  "Can you tell me more?",
  "I'm here to assist you with anything."
];

// Add a message to the chat
function addMessage(text, sender) {
  const message = document.createElement('div');
  message.classList.add('message', sender);
  message.innerText = text;
  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Add typing animation
function showTypingAnimation() {
  const typing = document.createElement('div');
  typing.classList.add('message', 'bot');
  typing.id = 'typing';
  typing.innerHTML = `<div class="typing">
    <span>.</span><span>.</span><span>.</span>
  </div>`;
  chatWindow.appendChild(typing);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

// Remove typing animation
function removeTypingAnimation() {
  const typing = document.getElementById('typing');
  if (typing) typing.remove();
}

// Fake bot reply with delay
function botReply() {
  showTypingAnimation();
  setTimeout(() => {
    removeTypingAnimation();
    const response = botResponses[Math.floor(Math.random() * botResponses.length)];
    addMessage(response, 'bot');
  }, 1500);
}

// Handle form submit
chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = userInput.value.trim();
  if (text === '') return;

  addMessage(text, 'user');
  userInput.value = '';
  botReply();
});
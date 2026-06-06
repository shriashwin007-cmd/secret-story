// chatbot.js - Simple static chatbot for Secret Story site
// This script provides a minimal FAQ chatbot without external APIs.

// Define FAQ as a map of lower‑cased keywords to answers.
const FAQ = {
  "opening hours": "We are open daily from 12 PM to 12 AM.",
  "location": "Secret Story is located at Khader Nawaz Khan Road, Nungambakkam, Chennai, inside The Slate Hotel.",
  "menu": "Our menu features a blend of continental and pan‑Asian dishes, plus signature cocktails crafted by our mixologists.",
  "booking": "You can reserve a table via the \"Reserve A Table\" button, or contact us on WhatsApp at +91 84280 15000.",
  "price range": "Prices start from ₹1,500 per person for a set menu; premium cocktail packages are also available.",
  "parking": "Valet parking is available on site.",
  "dress code": "Smart casual attire is required. No sportswear or sandals."
};

// Utility to create a message element
function createMessage(text, isUser) {
  const msg = document.createElement('div');
  msg.className = 'chatbot-message ' + (isUser ? 'user' : 'bot');
  msg.textContent = text;
  return msg;
}

// Get DOM elements
const btn = document.getElementById('chatbotBtn');
const win = document.getElementById('chatbotWindow');
const closeBtn = document.getElementById('closeChatBtn');
const body = document.getElementById('chatbotBody');
const input = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');

// Toggle window visibility
function toggleWindow() {
  if (win.style.display === 'none' || win.style.display === '') {
    win.style.display = 'flex';
    input.focus();
  } else {
    win.style.display = 'none';
  }
}

btn.addEventListener('click', toggleWindow);
closeBtn.addEventListener('click', toggleWindow);

// Simple matching algorithm – looks for any FAQ keyword within the question.
function getAnswer(question) {
  const q = question.toLowerCase();
  for (const key in FAQ) {
    if (q.includes(key)) {
      return FAQ[key];
    }
  }
  return "I’m sorry, I don’t have an answer for that. Please contact us directly for more information.";
}

function addUserMessage(text) {
  const msg = createMessage(text, true);
  body.appendChild(msg);
  body.scrollTop = body.scrollHeight;
}

function addBotMessage(text) {
  const msg = createMessage(text, false);
  body.appendChild(msg);
  body.scrollTop = body.scrollHeight;
}

function handleSend() {
  const question = input.value.trim();
  if (!question) return;
  addUserMessage(question);
  const answer = getAnswer(question);
  addBotMessage(answer);
  input.value = '';
}

sendBtn.addEventListener('click', handleSend);
input.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    handleSend();
  }
});

// Ensure hidden on load
win.style.display = 'none';

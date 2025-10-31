const sendBtn = document.getElementById('sendBtn');
const messageInput = document.getElementById('messageInput');
const chatBody = document.getElementById('chatBody');

const niReplies = [
  "Hey there! 👋",
 
  
];

function sendMessage() {
  const msg = messageInput.value.trim();
  if (msg === "") return;

 
  const userMsg = document.createElement('div');
  userMsg.classList.add('message', 'sent');
  userMsg.textContent = msg;
  chatBody.appendChild(userMsg);

  messageInput.value = "";
  chatBody.scrollTop = chatBody.scrollHeight;
 
  setTimeout(() => {
    const aiMsg = document.createElement('div');
    aiMsg.classList.add('message', 'received');
    aiMsg.textContent = getRandomReply();
    chatBody.appendChild(aiMsg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 1000);
}


function getRandomReply() {
  const index = Math.floor(Math.random() * niReplies.length);
  return "" + niReplies[index];
}

sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') sendMessage();
});
MediaKeyMessageEvent ("");

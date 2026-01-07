const text = "Hey, I'm Ananya Joshi ";
const emoji = "👋"; 
let index = 0;
const typingText = document.getElementById("typing-text");

function typeText() {
  if (index < text.length) {
    typingText.textContent += text.charAt(index);
    index++;
    setTimeout(typeText, 100);
  } else if (!document.getElementById("emoji-span")) {
    const span = document.createElement("span");
    span.id = "emoji-span";
    span.textContent = emoji;
    span.classList.add("shake-emoji"); 
    typingText.appendChild(span);
  }
}
document.addEventListener("DOMContentLoaded", typeText);
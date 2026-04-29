lucide.createIcons();

const textElement = document.getElementById('typing-text');
const phrases = [
    "Vaibhav Sankla",
    "Specializing in AI & Machine Learning...", 
    "Building Backend with Django...", 
    "Solving Complex Algorithms...",
    "Aspiring Python Developer..."
];

let phraseIndex = 0; let charIndex = 0;

function type() {
    if (charIndex < phrases[phraseIndex].length) {
        textElement.textContent += phrases[phraseIndex].charAt(charIndex);
        charIndex++; 
        setTimeout(type, 80);
    } else { 
        setTimeout(erase, 1500); 
    }
}

function erase() {
    if (charIndex > 0) {
        textElement.textContent = phrases[phraseIndex].substring(0, charIndex - 1);
        charIndex--; 
        setTimeout(erase, 40);
    } else {
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(type, 500);
    }
}

document.addEventListener('DOMContentLoaded', type);
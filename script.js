// Love Messages Array
const loveMessages = [
    "ครบรอบ 2 เดือนแล้วนะ ฉันรักคุณมาก",
    "2 เดือนที่ผ่านมาเป็นช่วงเวลาที่สวยงามที่สุด",
    "ขอบคุณที่อยู่กับฉันมา 2 เดือนเต็ม",
    "ความรักของเราเติบโตขึ้นทุกวัน",
    "2 เดือนแรกของเราจะเป็นแค่จุดเริ่มต้น",
    "ฉันรักคุณมากขึ้นทุกวัน",
    "ขอบคุณที่ทำให้ 2 เดือนนี้เป็นช่วงเวลาที่พิเศษ",
    "ความรักของเราจะไม่มีวันจบสิ้น",
    "คุณคือคนที่ฉันอยากใช้ชีวิตด้วยตลอดไป",
    "ฉันรู้สึกโชคดีที่มีคุณในชีวิต"
];

// Global Variables
let loveCount = 0;
let currentMessageIndex = 0;
let savedMessage = "";

// DOM Elements
const changeMessageBtn = document.getElementById('change-message');
const loveMessageElement = document.getElementById('love-message');
const interactiveHeart = document.getElementById('interactive-heart');
const loveCountElement = document.getElementById('love-count');
const addLoveBtn = document.getElementById('add-love');
const specialTextElement = document.getElementById('special-text');
const saveMessageBtn = document.getElementById('save-message');
const confettiContainer = document.getElementById('confetti-container');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Load saved data from localStorage
    loadSavedData();
    
    // Set up event listeners
    setupEventListeners();
    
    // Start heart animation
    startHeartAnimation();
    
    // Show welcome message
    showWelcomeMessage();
});

// Setup Event Listeners
function setupEventListeners() {
    // Change message button
    if (changeMessageBtn) {
        changeMessageBtn.addEventListener('click', changeLoveMessage);
    }
    
    // Interactive heart
    if (interactiveHeart) {
        interactiveHeart.addEventListener('click', handleHeartClick);
    }
    
    // Add love button
    if (addLoveBtn) {
        addLoveBtn.addEventListener('click', addLove);
    }
    
    // Save message button
    if (saveMessageBtn) {
        saveMessageBtn.addEventListener('click', saveSpecialMessage);
    }
    
    // Auto-save special message as user types
    if (specialTextElement) {
        specialTextElement.addEventListener('input', function() {
            savedMessage = this.value;
            localStorage.setItem('valentineSpecialMessage', savedMessage);
        });
    }
    
    // Image modal functionality
    setupImageModal();
}

// Change Love Message
function changeLoveMessage() {
    if (!loveMessageElement) return;
    
    currentMessageIndex = (currentMessageIndex + 1) % loveMessages.length;
    loveMessageElement.textContent = loveMessages[currentMessageIndex];
    
    // Add animation effect
    loveMessageElement.style.transform = 'scale(1.1)';
    setTimeout(() => {
        loveMessageElement.style.transform = 'scale(1)';
    }, 200);
    
    // Create heart particles
    if (changeMessageBtn) {
        createHeartParticles(changeMessageBtn);
    }
}

// Handle Heart Click
function handleHeartClick() {
    if (!interactiveHeart) return;
    
    // Add bounce animation
    interactiveHeart.style.transform = 'scale(1.3)';
    setTimeout(() => {
        interactiveHeart.style.transform = 'scale(1)';
    }, 300);
    
    // Create confetti
    createConfetti();
    
    // Add love count
    addLove();
    
    // Show love message
    showLoveMessage();
}

// Add Love
function addLove() {
    loveCount++;
    if (loveCountElement) {
        loveCountElement.textContent = loveCount;
        
        // Add pulse animation
        loveCountElement.style.transform = 'scale(1.2)';
        setTimeout(() => {
            loveCountElement.style.transform = 'scale(1)';
        }, 200);
    }
    
    // Save to localStorage
    localStorage.setItem('valentineLoveCount', loveCount);
    
    // Add celebration effect for milestones
    if (loveCount % 10 === 0) {
        createConfetti();
        showCelebrationMessage();
    }
}

// Save Special Message
function saveSpecialMessage() {
    if (!specialTextElement) return;
    
    savedMessage = specialTextElement.value;
    localStorage.setItem('valentineSpecialMessage', savedMessage);
    
    // Show success message
    showNotification('บันทึกข้อความเรียบร้อยแล้ว! 💕');
    
    // Add animation
    if (saveMessageBtn) {
        saveMessageBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            saveMessageBtn.style.transform = 'scale(1)';
        }, 150);
    }
}

// Load Saved Data
function loadSavedData() {
    // Load love count
    const savedLoveCount = localStorage.getItem('valentineLoveCount');
    if (savedLoveCount && loveCountElement) {
        loveCount = parseInt(savedLoveCount);
        loveCountElement.textContent = loveCount;
    }
    
    // Load special message
    const savedSpecialMessage = localStorage.getItem('valentineSpecialMessage');
    if (savedSpecialMessage && specialTextElement) {
        savedMessage = savedSpecialMessage;
        specialTextElement.value = savedMessage;
    }
}

// Create Heart Particles
function createHeartParticles(element) {
    if (!element) return;
    
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '💕';
        heart.style.position = 'fixed';
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        heart.style.fontSize = '30px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1000';
        heart.style.animation = `heartFloat ${2 + Math.random()}s ease-out forwards`;
        
        document.body.appendChild(heart);
        
        // Remove after animation
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 3000);
    }
}

// Create Confetti
function createConfetti() {
    if (!confettiContainer) return;
    
    const colors = ['#ff6b9d', '#ffa726', '#66bb6a', '#42a5f5', '#ab47bc'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        
        confettiContainer.appendChild(confetti);
        
        // Remove after animation
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 5000);
    }
}

// Show Love Message
function showLoveMessage() {
    const messages = [
        "ฉันรักคุณ! 💕",
        "คุณคือคนพิเศษ! ✨",
        "ขอบคุณที่อยู่กับฉัน! 🙏",
        "คุณทำให้ฉันมีความสุข! 😊",
        "ฉันคิดถึงคุณเสมอ! 💭"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    showNotification(randomMessage);
}

// Show Celebration Message
function showCelebrationMessage() {
    const messages = [
        "ยินดีด้วย! คุณได้ความรัก " + loveCount + " ครั้งแล้ว! 🎉",
        "ว้าว! ความรักของคุณเพิ่มขึ้นเป็น " + loveCount + " แล้ว! 💖",
        "น่าทึ่ง! คุณแสดงความรัก " + loveCount + " ครั้งแล้ว! 🌟"
    ];
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    showNotification(randomMessage);
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.background = 'linear-gradient(135deg, #d63384, #e83e8c)';
    notification.style.color = 'white';
    notification.style.padding = '15px 20px';
    notification.style.borderRadius = '10px';
    notification.style.fontSize = '1rem';
    notification.style.fontWeight = '500';
    notification.style.zIndex = '1001';
    notification.style.boxShadow = '0 4px 15px rgba(214, 51, 132, 0.3)';
    notification.style.animation = 'slideIn 0.3s ease-out';
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in forwards';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Show Welcome Message
function showWelcomeMessage() {
    setTimeout(() => {
        showNotification('ยินดีต้อนรับสู่เว็บไซต์ครบรอบ 2 เดือน! 💕');
        // Create heart balloons on first visit
        createHeartBalloons();
    }, 1000);
}

// Start Heart Animation
function startHeartAnimation() {
    // Add floating hearts periodically
    setInterval(() => {
        if (Math.random() < 0.3) { // 30% chance every interval
            createFloatingHeart();
        }
    }, 3000);
}

// Create Floating Heart
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.innerHTML = '💕';
    heart.style.position = 'fixed';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = '100vh';
    heart.style.fontSize = '50px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '100';
    heart.style.animation = 'floatUp 4s ease-out forwards';
    
    document.body.appendChild(heart);
    
    // Remove after animation
    setTimeout(() => {
        if (heart.parentNode) {
            heart.parentNode.removeChild(heart);
        }
    }, 4000);
}

// Create Heart Balloons
function createHeartBalloons() {
    const balloonCount = 15;
    const heartEmojis = ['💕', '💖', '💗', '💝', '💘', '💞', '💓', '💟'];
    
    for (let i = 0; i < balloonCount; i++) {
        setTimeout(() => {
            const balloon = document.createElement('div');
            balloon.innerHTML = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            balloon.style.position = 'fixed';
            balloon.style.left = Math.random() * 100 + '%';
            balloon.style.top = '100vh';
            balloon.style.fontSize = (40 + Math.random() * 40) + 'px';
            balloon.style.pointerEvents = 'none';
            balloon.style.zIndex = '100';
            balloon.style.animation = `balloonFloat ${6 + Math.random() * 4}s ease-out forwards`;
            balloon.style.transform = `rotate(${Math.random() * 360}deg)`;
            
            document.body.appendChild(balloon);
            
            // Remove after animation
            setTimeout(() => {
                if (balloon.parentNode) {
                    balloon.parentNode.removeChild(balloon);
                }
            }, 10000);
        }, i * 200); // Stagger the balloons
    }
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes heartFloat {
        0% {
            transform: translateY(0) scale(1);
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) scale(0.5);
            opacity: 0;
        }
    }
    
    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes balloonFloat {
        0% {
            transform: translateY(0) rotate(0deg) scale(0.5);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-120vh) rotate(720deg) scale(1.2);
            opacity: 0;
        }
    }
    
    @keyframes slideIn {
        0% {
            transform: translateX(100%);
            opacity: 0;
        }
        100% {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        0% {
            transform: translateX(0);
            opacity: 1;
        }
        100% {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Add keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Space bar to add love
    if (event.code === 'Space' && event.target.tagName !== 'TEXTAREA') {
        event.preventDefault();
        addLove();
    }
    
    // Enter to change message (when not in textarea)
    if (event.code === 'Enter' && event.target.tagName !== 'TEXTAREA') {
        event.preventDefault();
        changeLoveMessage();
    }
    
    // H key to click heart
    if (event.code === 'KeyH' && event.target.tagName !== 'TEXTAREA') {
        event.preventDefault();
        handleHeartClick();
    }
});

// Add touch support for mobile
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(event) {
    touchStartY = event.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(event) {
    touchEndY = event.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe up - add love
            addLove();
        } else {
            // Swipe down - change message
            changeLoveMessage();
        }
    }
}

// Add Easter egg - Konami code
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', function(event) {
    konamiCode.push(event.code);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Easter egg activated!
        showNotification('🎉 คุณพบ Easter Egg! ความรักของคุณเพิ่มขึ้น 100! 🎉');
        loveCount += 100;
        if (loveCountElement) {
            loveCountElement.textContent = loveCount;
        }
        localStorage.setItem('valentineLoveCount', loveCount);
        createConfetti();
        konamiCode = [];
    }
});

// Setup Image Modal
function setupImageModal() {
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-image');
    const captionText = document.getElementById('caption');
    const closeBtn = document.getElementsByClassName('close')[0];
    
    // Get all images in photo gallery
    const images = document.querySelectorAll('.photo-item img');
    
    // Add click event to each image
    images.forEach((img, index) => {
        img.addEventListener('click', function() {
            modal.classList.add('show');
            modalImg.src = this.src;
            captionText.innerHTML = this.alt + ' 💕';
            
            // Add heart particles when opening image
            createHeartParticles(this);
        });
    });
    
    // Close modal when clicking X
    closeBtn.addEventListener('click', function() {
        modal.classList.remove('show');
    });
    
    // Close modal when clicking outside the image
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.classList.remove('show');
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.classList.contains('show')) {
            modal.classList.remove('show');
        }
    });
}

console.log('💕 ครบรอบ 2 เดือน! 💕');
console.log('Keyboard shortcuts:');
console.log('- Space: Add love');
console.log('- Enter: Change message');
console.log('- H: Click heart');
console.log('- Escape: Close image modal');
console.log('- Try the Konami code for a surprise!');

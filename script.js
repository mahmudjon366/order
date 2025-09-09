// Professional Book Ordering System with Advanced Animations

// Telegram Bot Configuration (will be loaded from server)
let TELEGRAM_BOT_TOKEN = null;
const TELEGRAM_CHAT_ID = 'YOUR_CHAT_ID_HERE'; // Replace with your chat ID

// DOM Elements
const orderForm = document.getElementById('orderForm');
const successModal = new bootstrap.Modal(document.getElementById('successModal'));
const orderModal = new bootstrap.Modal(document.getElementById('orderModal'));

// Order buttons
const openOrderBtn = document.getElementById('openOrderBtn');
const heroOrderBtn = document.getElementById('heroOrderBtn');
const learnMoreBtn = document.getElementById('learnMoreBtn');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load bot configuration from server
    loadBotConfiguration()
        .then(() => {
            // Add event listeners
            setupEventListeners();
            
            // Initialize animations
            initializeAnimations();
            
            // Add loading states
            setupLoadingStates();
            
            // Test Telegram bot connection
            testTelegramBot();
            
            console.log('✅ Professional Book Ordering System initialized!');
            console.log('🤖 Bot token loaded from .env file');
        })
        .catch(error => {
            console.error('❌ Failed to load bot configuration:', error);
            showNotification('Bot konfiguratsiyasini yuklashda xato!', 'error');
        });
}

// Load bot configuration from server
function loadBotConfiguration() {
    return fetch('/api/bot-config')
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to load bot config');
            }
            return response.json();
        })
        .then(config => {
            TELEGRAM_BOT_TOKEN = config.botToken;
            console.log('🔑 Bot token loaded from .env file successfully!');
            console.log('🤖 Token starts with:', TELEGRAM_BOT_TOKEN.substring(0, 10) + '...');
        });
}

// Test Telegram bot connection on page load
function testTelegramBot() {
    if (!TELEGRAM_BOT_TOKEN) {
        console.error('❌ Bot token not loaded!');
        showNotification('Bot token yuklanmadi!', 'error');
        return;
    }
    
    console.log('🤖 Testing Telegram bot connection...');
    const testAPI = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getMe`;
    
    fetch(testAPI)
        .then(response => response.json())
        .then(data => {
            if (data.ok) {
                console.log('✅ Bot connected successfully!');
                console.log('🤖 Bot info:', data.result);
                console.log('📌 Bot username:', data.result.username);
                
                // Show bot info to user
                showNotification(`Bot "${data.result.first_name}" (.env dan yuklandi)!`, 'success');
            } else {
                console.error('❌ Bot connection failed:', data);
                showNotification('Bot connection failed. Check token.', 'error');
            }
        })
        .catch(error => {
            console.error('❌ Bot test failed:', error);
            showNotification('Bot connection test failed.', 'warning');
        });
}

// Manual test function for Telegram connection
function testTelegramConnection() {
    console.log('📨 Manual Telegram test started...');
    showNotification('Testing Telegram bot connection...', 'info');
    
    // Test message
    const testMessage = `
📨 <b>TEST MESSAGE</b> 📨

🤖 Bot connection test
🕐 Time: ${new Date().toLocaleString('uz-UZ')}

✅ If you see this message, the bot is working correctly!

#test #bot_working
    `.trim();
    
    // Send test message
    sendToTelegram({ test: true, timestamp: new Date().toLocaleString('uz-UZ') })
        .then(() => {
            console.log('✅ Test message sent successfully!');
            showNotification('Test message sent to Telegram bot!', 'success');
        })
        .catch(error => {
            console.error('❌ Test message failed:', error);
            showNotification(`Test failed: ${error.message}`, 'error');
        });
    
    // Override formatTelegramMessage temporarily for test
    const originalFormat = window.formatTelegramMessage;
    window.formatTelegramMessage = () => testMessage;
    
    setTimeout(() => {
        window.formatTelegramMessage = originalFormat;
    }, 1000);
}

function initializeAnimations() {
    // Trigger hero text animations on load
    setTimeout(() => {
        const words = document.querySelectorAll('.hero-title .word');
        words.forEach((word, index) => {
            setTimeout(() => {
                word.style.opacity = '1';
                word.style.transform = 'translateY(0)';
                word.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            }, index * 200);
        });
    }, 500);
    
    // Initialize scroll animations
    initializeScrollAnimations();
    
    // Add floating animation to hero icon
    const heroIcon = document.querySelector('.hero-icon i');
    if (heroIcon) {
        heroIcon.style.animation = 'float 3s ease-in-out infinite';
    }
}

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
            }
        });
    }, observerOptions);
    
    // Observe animated elements
    const animatedElements = document.querySelectorAll('.animate-scale-up, .animate-fade-in, .animate-slide-down');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px) scale(0.95)';
        element.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        observer.observe(element);
    });
}

function setupEventListeners() {
    // Form submission
    if (orderForm) {
        orderForm.addEventListener('submit', handleFormSubmission);
        console.log('✅ Order form listener added');
    } else {
        console.error('❌ Order form not found!');
    }
    
    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', formatPhoneNumber);
    }
    
    // Form validation on input
    const requiredInputs = orderForm?.querySelectorAll('[required]');
    requiredInputs?.forEach(input => {
        input.addEventListener('blur', validateInput);
        input.addEventListener('input', clearValidationError);
    });
    
    // Order modal buttons
    openOrderBtn?.addEventListener('click', () => {
        console.log('🔄 Opening order modal...');
        orderModal.show();
    });
    
    heroOrderBtn?.addEventListener('click', () => {
        console.log('🔄 Opening order modal from hero...');
        orderModal.show();
    });
    
    learnMoreBtn?.addEventListener('click', () => {
        document.getElementById('about').scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
    
    // Test Telegram button - removed as requested
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Debug: Log when modal is shown
    const orderModalElement = document.getElementById('orderModal');
    if (orderModalElement) {
        orderModalElement.addEventListener('shown.bs.modal', () => {
            console.log('📝 Order modal opened successfully');
            
            // Ensure form button works
            const submitBtn = document.querySelector('.submit-btn');
            if (submitBtn) {
                submitBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    console.log('🔘 Submit button clicked directly!');
                    handleFormSubmission(e);
                });
            }
        });
    }
}

function handleNavbarScroll() {
    const navbar = document.querySelector('.professional-nav');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

function setupLoadingStates() {
    // Add loading animation class when needed
    const submitButton = orderForm.querySelector('button[type="submit"]');
    submitButton.originalText = submitButton.innerHTML;
}

function handleBookSelection(event) {
    const button = event.target;
    const category = button.getAttribute('data-category');
    const card = button.closest('.book-card');
    
    // Remove previous selections
    document.querySelectorAll('.book-card').forEach(c => c.classList.remove('selected'));
    
    // Add selection to current card
    card.classList.add('selected');
    
    // Update form
    const bookCategorySelect = document.getElementById('bookCategory');
    bookCategorySelect.value = category;
    
    // Scroll to order form
    document.getElementById('order').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
    
    // Add pulse effect to order section
    const orderSection = document.getElementById('order');
    orderSection.classList.add('pulse');
    setTimeout(() => {
        orderSection.classList.remove('pulse');
    }, 2000);
    
    // Show success feedback
    showNotification('Kategoriya tanlandi! Iltimos, buyurtma formini to\'ldiring.', 'success');
}

function formatPhoneNumber(event) {
    let value = event.target.value.replace(/\D/g, '');
    
    if (value.startsWith('998')) {
        value = value.substring(3);
    }
    
    if (value.length >= 2) {
        value = `+998 ${value.substring(0, 2)} ${value.substring(2, 5)} ${value.substring(5, 7)} ${value.substring(7, 9)}`;
    } else if (value.length > 0) {
        value = `+998 ${value}`;
    }
    
    event.target.value = value.trim();
}

function validateInput(event) {
    const input = event.target;
    const value = input.value.trim();
    
    // Clear previous validation
    clearValidationError(event);
    
    if (input.hasAttribute('required') && !value) {
        showValidationError(input, 'Bu maydon to\'ldirilishi shart!');
        return false;
    }
    
    // Specific validations
    switch (input.type) {
        case 'tel':
            // More flexible phone validation
            if (value && value.length < 10) {
                showValidationError(input, 'Telefon raqami to\'liq emas!');
                return false;
            }
            break;
        case 'email':
            if (value && !isValidEmail(value)) {
                showValidationError(input, 'Email manzili noto\'g\'ri formatda!');
                return false;
            }
            break;
    }
    
    return true;
}

function clearValidationError(event) {
    const input = event.target;
    input.classList.remove('is-invalid');
    const errorDiv = input.parentNode.querySelector('.invalid-feedback');
    if (errorDiv) {
        errorDiv.remove();
    }
}

function showValidationError(input, message) {
    input.classList.add('is-invalid');
    
    // Remove existing error message
    const existingError = input.parentNode.querySelector('.invalid-feedback');
    if (existingError) {
        existingError.remove();
    }
    
    // Add new error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'invalid-feedback';
    errorDiv.textContent = message;
    input.parentNode.appendChild(errorDiv);
}

function isValidPhoneNumber(phone) {
    const phoneRegex = /^\+998 \d{2} \d{3} \d{2} \d{2}$/;
    return phoneRegex.test(phone);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function handleFormSubmission(event) {
    event.preventDefault();
    console.log('📝 Form submitted!');
    
    // Validate all required fields
    const isValid = validateForm();
    console.log('✅ Form validation result:', isValid);
    
    if (!isValid) {
        showNotification('Iltimos, barcha majburiy maydonlarni to\'ldiring!', 'error');
        return;
    }
    
    // Get form data
    const formData = getFormData();
    console.log('📝 Form data collected:', formData);
    
    // Show loading state briefly
    showLoadingState(true);
    
    // Show success message immediately after short delay
    setTimeout(() => {
        console.log('✅ Showing success modal...');
        showLoadingState(false);
        showSuccessModal();
        resetForm();
        
        // Hide order modal
        orderModal.hide();
        
        // Send to Telegram in background
        sendToTelegramBackground(formData);
    }, 800); // Short delay for user experience
}

// Send to Telegram in background without affecting UI
function sendToTelegramBackground(formData) {
    console.log('🚀 Starting Telegram send process...');
    console.log('📝 Form data to send:', formData);
    
    sendToTelegram(formData)
        .then(() => {
            console.log('✅ Order sent to Telegram successfully!');
            showNotification('Buyurtma Telegram botga muvaffaqiyatli yuborildi!', 'success');
        })
        .catch((error) => {
            console.error('❌ Error sending to Telegram:', error);
            console.log('🔍 Error details:', error.message);
            // Show a small notification about the issue
            showNotification('Bot bilan bog\'lanishda muammo. Iltimos, keyinroq qayta urinib ko\'ring.', 'warning');
        });
}

function validateForm() {
    const requiredInputs = orderForm.querySelectorAll('[required]');
    let isValid = true;
    
    requiredInputs.forEach(input => {
        const event = { target: input };
        if (!validateInput(event)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function getFormData() {
    return {
        fullName: document.getElementById('fullName').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        bookTitle: document.getElementById('bookTitle').value.trim(),
        author: document.getElementById('author').value.trim(),
        quantity: document.getElementById('quantity').value,
        deliveryTime: document.getElementById('deliveryTime').value.trim(),
        timestamp: new Date().toLocaleString('uz-UZ')
    };
}

function sendToTelegram(orderData) {
    // Check if bot token is loaded
    if (!TELEGRAM_BOT_TOKEN) {
        console.error('❌ Bot token not available!');
        return Promise.reject(new Error('Bot token yuklanmadi! Sahifani yangilang.'));
    }
    
    // Create message text
    const message = formatTelegramMessage(orderData);
    
    // If chat ID is not configured, get it from the first message
    if (TELEGRAM_CHAT_ID === 'YOUR_CHAT_ID_HERE') {
        console.log('Getting chat ID from bot...');
        return getChatIdAndSendMessage(message);
    }
    
    // Send to Telegram Bot API
    const telegramAPI = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    
    const data = {
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'HTML'
    };
    
    return fetch(telegramAPI, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    });
}

// Function to get chat ID and send message
function getChatIdAndSendMessage(message) {
    console.log('🔍 Getting chat ID from bot updates...');
    const getUpdatesAPI = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getUpdates`;
    
    return fetch(getUpdatesAPI)
        .then(response => {
            console.log('📶 Bot API response status:', response.status);
            return response.json();
        })
        .then(data => {
            console.log('📝 Bot updates data:', data);
            
            if (data.ok && data.result && data.result.length > 0) {
                // Get the most recent chat ID
                const latestUpdate = data.result[data.result.length - 1];
                console.log('📝 Latest update:', latestUpdate);
                
                const chatId = latestUpdate.message?.chat?.id || latestUpdate.callback_query?.message?.chat?.id;
                console.log('🎯 Found chat ID:', chatId);
                
                if (chatId) {
                    // Send message to the detected chat
                    const telegramAPI = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
                    console.log('📤 Sending message to chat ID:', chatId);
                    
                    const sendData = {
                        chat_id: chatId,
                        text: message,
                        parse_mode: 'HTML'
                    };
                    
                    return fetch(telegramAPI, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(sendData)
                    })
                    .then(response => {
                        console.log('📤 Send message response status:', response.status);
                        return response.json();
                    })
                    .then(result => {
                        console.log('📤 Send message result:', result);
                        if (!result.ok) {
                            throw new Error(`Telegram API error: ${result.description}`);
                        }
                        return result;
                    });
                } else {
                    throw new Error('Chat ID topilmadi. Iltimos, avval botga /start yuboring.');
                }
            } else {
                console.log('⚠️ No updates found or API error:', data);
                throw new Error('Bot bilan hali suhbat boshlanmagan. Iltimos, avval botga /start yuboring.');
            }
        });
}

function formatTelegramMessage(data) {
    return `
🔹 <b>YANGI KITOB BUYURTMASI</b> 🔹

👤 <b>Mijoz:</b> ${data.fullName}
📞 <b>Telefon:</b> ${data.phone}

📚 <b>Kitob Ma'lumotlari:</b>
└ <b>Kategoriya:</b> ${data.bookCategory}
└ <b>Kitob nomi:</b> ${data.bookTitle}
${data.author ? `└ <b>Muallif:</b> ${data.author}` : ''}
└ <b>Miqdori:</b> ${data.quantity} dona

🏠 <b>Yetkazib berish manzili:</b>
${data.address}

${data.notes ? `💬 <b>Qo'shimcha izohlar:</b>\n${data.notes}` : ''}

🕐 <b>Buyurtma vaqti:</b> ${data.timestamp}

#yangi_buyurtma #kitob
    `.trim();
}

function showLoadingState(show) {
    const submitButton = orderForm.querySelector('button[type="submit"]');
    
    if (show) {
        submitButton.disabled = true;
        submitButton.classList.add('loading');
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Yuborilmoqda...';
    } else {
        submitButton.disabled = false;
        submitButton.classList.remove('loading');
        submitButton.innerHTML = submitButton.originalText;
    }
}

function showSuccessModal() {
    successModal.show();
}

function resetForm() {
    orderForm.reset();
    
    // Clear any validation errors
    orderForm.querySelectorAll('.is-invalid').forEach(input => {
        input.classList.remove('is-invalid');
    });
    
    orderForm.querySelectorAll('.invalid-feedback').forEach(error => {
        error.remove();
    });
    
    // Clear book selections
    document.querySelectorAll('.book-card').forEach(card => {
        card.classList.remove('selected');
    });
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-triangle' : 'info-circle'} me-2"></i>
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Add navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(13, 110, 253, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.backgroundColor = '';
        navbar.style.backdropFilter = '';
    }
});

// Easter egg: Konami code
let konamiCode = [];
const konami = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konami.join(',')) {
        showNotification('🎉 Konami Code activated! You found the secret!', 'success');
        document.body.style.animation = 'rainbow 2s infinite';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});

// Add rainbow animation for Easter egg
const style = document.createElement('style');
style.textContent = `
@keyframes rainbow {
    0% { filter: hue-rotate(0deg); }
    100% { filter: hue-rotate(360deg); }
}
`;
document.head.appendChild(style);
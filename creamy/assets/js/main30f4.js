const productImages = [
    'https://i.ibb.co/VWBQNHV9/image.png',
];

// Carousel functionality
let currentImageIndex = 0;
const carousel = document.getElementById('carousel');
const carouselImage = document.getElementById('carousel-image');
const carouselCounter = document.getElementById('carousel-counter');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

// Touch/drag variables
let isDragging = false;
let dragStart = 0;
let dragOffset = 0;
let dragVelocity = 0;
let dragTime = 0;

function updateCarousel() {
    carouselImage.src = productImages[currentImageIndex];
    carouselImage.setAttribute('crossorigin', 'anonymous');
    carouselCounter.textContent = `${currentImageIndex + 1}/${productImages.length}`;
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % productImages.length;
    updateCarousel();
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + productImages.length) % productImages.length;
    updateCarousel();
}

prevBtn.addEventListener('click', prevImage);
nextBtn.addEventListener('click', nextImage);

// Mouse drag
carousel.addEventListener('mousedown', (e) => {
    isDragging = true;
    dragStart = e.clientX;
    dragOffset = 0;
    dragTime = Date.now();
    carousel.classList.add('dragging');
});

carousel.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    dragOffset = e.clientX - dragStart;
    const elapsed = Date.now() - dragTime;
    dragVelocity = dragOffset / (elapsed || 1);
    carouselImage.style.transform = `translateX(${dragOffset}px)`;
});

carousel.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    carousel.classList.remove('dragging');
    
    const threshold = 50;
    if (dragOffset > threshold || dragVelocity > 0.3) {
        prevImage();
    } else if (dragOffset < -threshold || dragVelocity < -0.3) {
        nextImage();
    }
    
    carouselImage.style.transform = '';
    dragOffset = 0;
});

carousel.addEventListener('mouseleave', () => {
    if (isDragging) {
        isDragging = false;
        carousel.classList.remove('dragging');
        carouselImage.style.transform = '';
    }
});

// Touch drag
carousel.addEventListener('touchstart', (e) => {
    isDragging = true;
    dragStart = e.touches[0].clientX;
    dragOffset = 0;
    dragTime = Date.now();
});

carousel.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    dragOffset = e.touches[0].clientX - dragStart;
    const elapsed = Date.now() - dragTime;
    dragVelocity = dragOffset / (elapsed || 1);
    carouselImage.style.transform = `translateX(${dragOffset}px)`;
});

carousel.addEventListener('touchend', () => {
    if (!isDragging) return;
    isDragging = false;
    
    const threshold = 50;
    if (dragOffset > threshold || dragVelocity > 0.3) {
        prevImage();
    } else if (dragOffset < -threshold || dragVelocity < -0.3) {
        nextImage();
    }
    
    carouselImage.style.transform = '';
    dragOffset = 0;
});

// Countdown timer
function updateCountdown() {
    const now = new Date();
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0);
    
    const difference = midnight.getTime() - now.getTime();
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / 1000 / 60) % 60);
    const seconds = Math.floor((difference / 1000) % 60);
    
    const countdownEl = document.getElementById('countdown');
    countdownEl.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Delivery date calculation
function getDeliveryDateRange() {
    const today = new Date();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() + 1);
    const endDate = new Date(today);
    endDate.setDate(today.getDate() + 10);
    
    const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    
    const formatDate = (date) => {
        const day = date.getDate();
        const month = months[date.getMonth()];
        return `${day} de ${month}`;
    };
    
    return `Receba até ${formatDate(startDate)}–${formatDate(endDate)}`;
}

document.getElementById('delivery-date').textContent = getDeliveryDateRange();

const reviews = [
    {
        id: 1,
        name: 'Isabela Rocha',
        date: '09/10/2025 18:22',
        rating: 5,
        text: 'O combo é ótimo, comprei principalmente pelo sabão, creme de olho e vitamina C. O protetor não é meu favorito, mas para usar no dia a dia dentro de casa, vale a pena.',
        avatar: 'https://i.postimg.cc/X7ZXDTwk/default-avatar-profile-icon-vector-social-media-user-photo-183042379.webp'
    },
    {
        id: 2,
        name: 'Gabriela Nunes',
        date: '17/09/2025 13:50',
        rating: 5,
        text: 'Foi meu primeiro contato com skincare, amo a comunicação da creamy e como eles facilitam o entendimento de iniciantes no assunto, adorei meu kit, minha pele melhorou bastante. tenho algumas considerações quanto ao eye cream e ao protetor solar, que esfarelam mas ainda sim recompraria. penso tambem que a quantidade de produtos pode ser revista para que o kit todo durasse um periodo similar e não precisassemos repor produtos individuais, por exemplo, se utilizamos o eye cream e o serum hidratante 2x por dia e o acido mandelico apenas uma o hidratante e o eye cream acabam bem antes, o kit fica incompleto. comprei ha 4 meses (parcelado em 6x no cartao) e penso que o kit dura esses 6 meses, apenas os dois produtos citados que não',
        avatar: 'https://scontent.fplu43-1.fna.fbcdn.net/v/t1.6435-1/107612278_3008577069228864_7535367358121052483_n.jpg?stp=dst-jpg_s120x120_tt6&_nc_cat=110&ccb=1-7&_nc_sid=e99d92&_nc_ohc=41aMK0pXCH4Q7kNvwEVTywU&_nc_oc=AdkYdb9qxYWrZjY7U0jwgccGppuZj3fEyHuI2mEIe8Xpu-Q31TepPPMQ77VnF-w_yAAYziMIcBQ0p4OflPwfGfd7&_nc_zt=24&_nc_ht=scontent.fplu43-1.fna&_nc_gid=FdKPkulq4iD10-ydYH9xCw&oh=00_Afg--bh8hlX4MPn3tqc5RVMZua997WJctv5RO3pK3vBb9g&oe=694C2D68'
    },
    {
        id: 3,
        name: 'Thais Lima',
        date: '02/09/2025 08:31',
        rating: 5,
        text: 'Estou usando há algumas semanas e amei! A loção deixa a pele macia e o cheiro é muito aconchegante, bem docinho. Virou meu kit favorito ❤️',
        avatar: 'https://i.postimg.cc/52FR1Jdj/238b49e8-15de-42bb-8601-fcf03aef0216-AA460.jpg'
    },
    {
        id: 4,
        name: 'Mariana Oliveira',
        date: '14/08/2025 21:00',
        rating: 5,
        text: 'Uma linha incrível, já fiz vídeos indicando a marca e minhas seguidoras amaram! Vão comprar também, os produtos são de muita qualidade',
        avatar: 'https://i.postimg.cc/X7ZXDTwk/default-avatar-profile-icon-vector-social-media-user-photo-183042379.webp'
    },
    {
        id: 5,
        name: 'Fernanda Torres',
        date: '01/08/2025 17:40',
        rating: 5,
        text: 'Ótimos produtos, minha pela tá ficando radiante, obrigada por estar trazendo minha alto estima de volta 🩷',
        avatar: 'https://i.postimg.cc/wTrGSvP7/d72a9a72-73da-4842-9fe6-a0dae9fc079f-CR0-0-1500-1500-SX460.jpg'
    },
    {
        id: 6,
        name: 'Luiza Carvalho',
        date: '21/07/2025 10:12',
        rating: 5,
        text: 'Ótimo kit! Eu só trocaria o Sérum Hidratante pelo Calm Cream. O gel de limpeza é ótimo mas a emulsão é melhor. A vitamina C eu já conhecia e amo. O protetor solar me surpreendeu positivamente. O Ácido Mandélico é bom, mas eu trocaria pelo Retinol. Eye cream é ótimo, hidrata bastante.',
        avatar: 'https://i.postimg.cc/SNPvws5K/49ee1e54-9923-43c0-bb98-73ef66dd07c8-CR0-0-1125-1125-SX460.jpg'
    }
];



// Render reviews
function renderReviews() {
    const container = document.getElementById('reviews-container');
    container.innerHTML = reviews.map(review => `
        <div class="border-b border-gray-100 pb-4 last:border-0">
            <div class="flex items-start gap-3">
                <div class="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-gray-200">
                    <img src="${review.avatar}" alt="${review.name}" class="w-full h-full object-cover" crossorigin="anonymous" onerror="this.style.display='none'">
                </div>
                <div class="flex-1">
                    <div class="flex items-center justify-between mb-1">
                        <h4 class="text-sm font-semibold text-gray-900">${review.name}</h4>
                        <span class="text-xs text-gray-500">${review.date}</span>
                    </div>
                    <div class="flex text-yellow-500 text-xs mb-2">${'⭐'.repeat(review.rating)}</div>
                    <p class="text-sm text-gray-700 leading-relaxed mb-2">${review.text}</p>
                </div>
            </div>
        </div>
    `).join('');
}

renderReviews();

// Load more reviews
document.getElementById('load-more-reviews').addEventListener('click', function() {
    const btn = this;
    btn.innerHTML = '<div class="w-4 h-4 border-2 border-gray-400 border-t-gray-900 rounded-full animate-spin"></div><span>Carregando mais avaliações...</span>';
    btn.disabled = true;
    
    setTimeout(() => {
        btn.innerHTML = '<span>Carregar mais avaliações</span><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/></svg>';
        btn.disabled = false;
    }, 2000);
});

// Store popup
const storeSection = document.getElementById('store-section');
const storePopup = document.getElementById('store-popup');
const closeStorePopup = document.getElementById('close-store-popup');

storeSection.addEventListener('click', () => {
    storePopup.classList.remove('hidden');
    document.body.classList.add('no-scroll');
});

closeStorePopup.addEventListener('click', () => {
    storePopup.classList.add('hidden');
    document.body.classList.remove('no-scroll');
});

storePopup.addEventListener('click', (e) => {
    if (e.target === storePopup) {
        storePopup.classList.add('hidden');
        document.body.classList.remove('no-scroll');
    }
});

// Chat popup
const chatBtn = document.getElementById('chat-btn');
const chatPopup = document.getElementById('chat-popup');
const closeChatPopup = document.getElementById('close-chat-popup');
const chatInput = document.getElementById('chat-input');
const sendChatBtn = document.getElementById('send-chat-btn');
const chatMessages = document.getElementById('chat-messages');

chatBtn.addEventListener('click', () => {
    chatPopup.classList.remove('hidden');
    document.body.classList.add('no-scroll');
});

closeChatPopup.addEventListener('click', () => {
    chatPopup.classList.add('hidden');
    document.body.classList.remove('no-scroll');
});

chatPopup.addEventListener('click', (e) => {
    if (e.target === chatPopup) {
        chatPopup.classList.add('hidden');
        document.body.classList.remove('no-scroll');
    }
});

// Send chat message
function sendChatMessage() {
    const message = chatInput.value.trim();
    if (!message) return;
    
    // Add user message
    const userMsg = document.createElement('div');
    userMsg.className = 'flex justify-end';
    userMsg.innerHTML = `
        <div class="max-w-xs px-4 py-2.5 rounded-lg bg-red-600 text-white rounded-br-none">
            <p class="text-sm">${message}</p>
        </div>
    `;
    chatMessages.appendChild(userMsg);
    chatInput.value = '';
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Simulate AI response
    setTimeout(() => {
        const responses = [
            'Ótima pergunta! 😊 Nossos produtos são 100% autênticos e originais da Creamy Skincare.',
            'Posso ajudá-lo com informações sobre os produtos? Qual está interessado?',
            'Temos frete grátis e garantia de autenticidade! Algo mais?',
            'Estou aqui para ajudar! 🌟 Qual é sua dúvida sobre o Kit Creamy Skincare?',
            'Você pode verificar a autenticidade pelo selo holográfico que vem em cada produto!'
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        const aiMsg = document.createElement('div');
        aiMsg.className = 'flex justify-start';
        aiMsg.innerHTML = `
            <div class="max-w-xs px-4 py-2.5 rounded-lg bg-gray-100 text-gray-900 rounded-bl-none">
                <p class="text-sm">${randomResponse}</p>
            </div>
        `;
        chatMessages.appendChild(aiMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);
}

sendChatBtn.addEventListener('click', sendChatMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendChatMessage();
    }
});

// Follow store
let isFollowing = false;
const followBtn = document.getElementById('follow-btn');

followBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    isFollowing = !isFollowing;
    
    if (isFollowing) {
        followBtn.textContent = 'Seguindo';
        followBtn.classList.remove('bg-red-600', 'hover:bg-red-700');
        followBtn.classList.add('bg-gray-500', 'hover:bg-gray-600');
    } else {
        followBtn.textContent = 'Seguir';
        followBtn.classList.remove('bg-gray-500', 'hover:bg-gray-600');
        followBtn.classList.add('bg-red-600', 'hover:bg-red-700');
    }
});

// Cart functionality
let cartItems = 0;
const cartBadge = document.getElementById('cart-badge');
const cartToast = document.getElementById('cart-toast');
const toastMessage = document.getElementById('toast-message');
const addToCartBtn = document.getElementById('add-to-cart-btn');
const buyNowBtn = document.getElementById('buy-now-btn');

function showCartToast(message) {
    toastMessage.textContent = message;
    cartToast.classList.remove('hidden');
    cartToast.classList.add('toast-enter');
    
    setTimeout(() => {
        cartToast.classList.add('toast-exit');
        setTimeout(() => {
            cartToast.classList.add('hidden');
            cartToast.classList.remove('toast-enter', 'toast-exit');
        }, 300);
    }, 3000);
}

function updateCartBadge() {
    if (cartItems > 0) {
        cartBadge.classList.remove('hidden');
        cartBadge.textContent = cartItems;
    } else {
        cartBadge.classList.add('hidden');
    }
}

addToCartBtn.addEventListener('click', () => {
    cartItems++;
    updateCartBadge();

    // opcional: manter toast por 300ms antes de redirecionar
    setTimeout(() => {
        window.location.href = 'https://pay.tiktokpagamentos.com/691af36d01d4e947cf566af0';
    }, 300);
});

buyNowBtn.addEventListener('click', () => {
    // Redirect to checkout
    window.location.href = 'https://pay.tiktokpagamentos.com/691af36d01d4e947cf566af0';
});

// Initialize
updateCarousel();

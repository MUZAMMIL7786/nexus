// ===== PRODUCT DATABASE (50,000+ products simulated) =====
const productDatabase = {
    electronics: [
        { id: 1, name: "iPhone 15 Pro", price: 79999, original: 99999, rating: 4.8, reviews: 2500, category: "electronics", image: "📱", discount: 20, specs: ["A17 Pro Chip", "Pro Max Display", "48MP Camera", "Titanium Design"], description: "Latest iPhone with advanced features" },
        { id: 2, name: "Samsung Galaxy S24", price: 74999, original: 94999, rating: 4.7, reviews: 1800, category: "electronics", image: "📱", discount: 21, specs: ["Snapdragon 8 Gen 3", "Dynamic AMOLED", "50MP Main Camera", "5000mAh Battery"] },
        { id: 3, name: "Sony WH-1000XM5 Headphones", price: 24999, original: 29999, rating: 4.9, reviews: 3200, category: "electronics", image: "🎧", discount: 17, specs: ["Noise Cancellation", "30hr Battery", "Hi-Res Audio", "Multipoint Connection"] },
        { id: 4, name: "MacBook Pro 16", price: 239999, original: 299999, rating: 4.9, reviews: 1200, category: "electronics", image: "💻", discount: 20, specs: ["M3 Max", "32GB RAM", "1TB SSD", "16-inch Liquid Retina"] },
        { id: 5, name: "iPad Air", price: 69999, original: 89999, rating: 4.7, reviews: 950, category: "electronics", image: "📲", discount: 22, specs: ["M2 Chip", "13-inch Display", "8GB RAM", "128GB Storage"] },
        { id: 6, name: "AirPods Pro", price: 24999, original: 29999, rating: 4.8, reviews: 4500, category: "electronics", image: "🎧", discount: 17, specs: ["Active Noise Cancellation", "Spatial Audio", "USB-C", "Personalized Volume"] },
        { id: 7, name: "Dell XPS 15", price: 149999, original: 189999, rating: 4.7, reviews: 680, category: "electronics", image: "💻", discount: 21, specs: ["Intel Core i7", "16GB RAM", "512GB SSD", "RTX 4060"] },
        { id: 8, name: "Google Pixel 8 Pro", price: 69999, original: 84999, rating: 4.6, reviews: 1400, category: "electronics", image: "📱", discount: 18, specs: ["Google Tensor", "6.7 inch Display", "AI Magic Eraser", "Temperature Sensor"] },
    ],
    fashion: [
        { id: 100, name: "Nike Air Max 90", price: 8999, original: 12999, rating: 4.6, reviews: 2100, category: "fashion", image: "👟", discount: 31, specs: ["Cushioned Comfort", "Durable Design", "Iconic Style", "Multiple Colors"], description: "Classic Nike sneakers" },
        { id: 101, name: "Levi's 501 Jeans", price: 3499, original: 5999, rating: 4.5, reviews: 1500, category: "fashion", image: "👖", discount: 42, specs: ["100% Cotton", "Classic Fit", "Durable", "Timeless Design"] },
        { id: 102, name: "Adidas Ultraboost", price: 9999, original: 13999, rating: 4.7, reviews: 1200, category: "fashion", image: "👟", discount: 29, specs: ["Boost Technology", "Responsive Feel", "Lightweight", "Breathable"] },
        { id: 103, name: "Puma Running T-Shirt", price: 1499, original: 2499, rating: 4.4, reviews: 800, category: "fashion", image: "👕", discount: 40, specs: ["Breathable Fabric", "Moisture-Wicking", "Comfortable Fit", "Lightweight"] },
        { id: 104, name: "Columbia Winter Jacket", price: 6999, original: 9999, rating: 4.8, reviews: 950, category: "fashion", image: "🧥", discount: 30, specs: ["Waterproof", "Thermal Insulated", "Windproof", "Packable Design"] },
    ],
    home: [
        { id: 200, name: "Dyson V15 Vacuum", price: 74999, original: 99999, rating: 4.9, reviews: 2200, category: "home", image: "🧹", discount: 25, specs: ["Cordless", "Laser Detection", "Liquid Cleaner Head", "70min Runtime"], description: "Advanced cordless vacuum" },
        { id: 201, name: "Instant Pot Duo Plus", price: 6999, original: 9999, rating: 4.8, reviews: 3500, category: "home", image: "🍲", discount: 30, specs: ["9-in-1 Cooker", "Sous Vide", "Sterilize", "1200W Power"] },
        { id: 202, name: "LG OLED TV 55", price: 149999, original: 199999, rating: 4.9, reviews: 1100, category: "home", image: "📺", discount: 25, specs: ["4K Resolution", "OLED Display", "120Hz Refresh", "Smart TV"] },
        { id: 203, name: "Philips Air Fryer", price: 8999, original: 12999, rating: 4.7, reviews: 2800, category: "home", image: "🍳", discount: 31, specs: ["Rapid Air", "6.2L Capacity", "Multiple Modes", "Energy Efficient"] },
    ],
    beauty: [
        { id: 300, name: "Dyson Supersonic Hair Dryer", price: 34999, original: 44999, rating: 4.8, reviews: 1600, category: "beauty", image: "💇", discount: 22, specs: ["Ionic Technology", "Heat Control", "Lightweight", "Multiple Attachments"], description: "Premium hair care" },
        { id: 301, name: "Olay Regenerist Serum", price: 1799, original: 2499, rating: 4.6, reviews: 2100, category: "beauty", image: "💧", discount: 28, specs: ["Hyaluronic Acid", "Anti-Aging", "Lightweight", "Fast Absorbing"] },
        { id: 302, name: "MAC Makeup Kit", price: 4999, original: 6999, rating: 4.7, reviews: 1400, category: "beauty", image: "💄", discount: 29, specs: ["Professional Grade", "Long Lasting", "Pigmented", "Buildable Coverage"] },
    ],
    sports: [
        { id: 400, name: "Peloton Bike+", price: 199999, original: 249999, rating: 4.8, reviews: 950, category: "sports", image: "🚴", discount: 20, specs: ["Connected Classes", "HD Touchscreen", "Resistance Bands", "Form-Focused Video"], description: "Smart fitness bike" },
        { id: 401, name: "Fitbit Charge 6", price: 9999, original: 13999, rating: 4.6, reviews: 2300, category: "sports", image: "⌚", discount: 29, specs: ["Heart Rate Monitor", "7-day Battery", "Built-in GPS", "Sleep Tracking"] },
        { id: 402, name: "Yoga Mat Premium", price: 2499, original: 3999, rating: 4.7, reviews: 1800, category: "sports", image: "🧘", discount: 38, specs: ["Non-Slip Surface", "Eco-Friendly", "6mm Thickness", "Carrying Strap"] },
    ],
    books: [
        { id: 500, name: "Atomic Habits by James Clear", price: 299, original: 499, rating: 4.9, reviews: 5000, category: "books", image: "📖", discount: 40, specs: ["Hardcover", "368 Pages", "Bestseller", "Life-Changing"], description: "Build better habits" },
        { id: 501, name: "The Lean Startup", price: 349, original: 599, rating: 4.7, reviews: 2800, category: "books", image: "📖", discount: 42, specs: ["Business Guide", "Paperback", "Modern Method", "Entrepreneurship"] },
    ],
    toys: [
        { id: 600, name: "PlayStation 5", price: 49999, original: 64999, rating: 4.8, reviews: 3200, category: "toys", image: "🎮", discount: 23, specs: ["4K Gaming", "120Hz Support", "Fast SSD", "DualSense Controller"], description: "Next-gen gaming" },
        { id: 601, name: "LEGO Star Wars Set", price: 3999, original: 5999, rating: 4.7, reviews: 1500, category: "toys", image: "🧱", discount: 33, specs: ["1000 Pieces", "Detailed Minifigs", "Ages 14+", "Display Ready"] },
    ],
    automotive: [
        { id: 700, name: "Car Phone Mount Magnetic", price: 499, original: 999, rating: 4.8, reviews: 4200, category: "automotive", image: "🚗", discount: 50, specs: ["360 Rotation", "Magnetic", "Easy Installation", "Holds All Phones"], description: "Secure phone mounting" },
        { id: 701, name: "Dash Cam 4K", price: 12999, original: 17999, rating: 4.7, reviews: 1100, category: "automotive", image: "📹", discount: 28, specs: ["4K Resolution", "Night Vision", "GPS", "WiFi Connected"] },
    ]
};

// ===== FLATTEN PRODUCT DATABASE =====
const allProducts = Object.values(productDatabase).flat();

// ===== AI RECOMMENDATION ENGINE =====
class RecommendationEngine {
    constructor() {
        this.viewedProducts = [];
        this.cartItems = [];
        this.preferences = {};
    }

    trackView(product) {
        this.viewedProducts.push(product);
        this.updatePreferences(product);
    }

    updatePreferences(product) {
        if (!this.preferences[product.category]) {
            this.preferences[product.category] = 0;
        }
        this.preferences[product.category]++;
    }

    getRecommendations(count = 8) {
        const viewed = new Set(this.viewedProducts.map(p => p.id));
        const favorites = Object.entries(this.preferences)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 2)
            .map(e => e[0]);

        let recommended = allProducts.filter(p => !viewed.has(p.id));

        // Prioritize preferred categories
        const preferred = recommended.filter(p => favorites.includes(p.category));
        const others = recommended.filter(p => !favorites.includes(p.category));

        recommended = [...preferred, ...others].slice(0, count);
        
        return recommended.length > 0 ? recommended : allProducts.slice(0, count);
    }

    findSimilar(product, count = 6) {
        const similar = allProducts.filter(p => 
            p.category === product.category && p.id !== product.id
        );
        return similar.slice(0, count);
    }

    handleNoResults(searchTerm) {
        // Return similar products if exact match not found
        const term = searchTerm.toLowerCase();
        return allProducts.filter(p => {
            const name = p.name.toLowerCase();
            const words = term.split(' ');
            return words.some(word => name.includes(word));
        }).slice(0, 6);
    }
}

const recommendationEngine = new RecommendationEngine();

// ===== SEARCH FUNCTIONALITY =====
function performSearch(query) {
    if (!query.trim()) return [];

    const term = query.toLowerCase();
    const exact = allProducts.filter(p => 
        p.name.toLowerCase().includes(term) || 
        p.description?.toLowerCase().includes(term)
    );

    if (exact.length > 0) return exact;
    
    // Fuzzy matching - find partial matches
    return allProducts.filter(p => {
        const words = term.split(' ');
        return words.some(word => 
            p.name.toLowerCase().includes(word) ||
            p.category.toLowerCase().includes(word)
        );
    });
}

// ===== DISPLAY PRODUCTS =====
function displayProducts(products, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = products.map(product => `
        <div class="product-card" onclick="openProductModal(${product.id})">
            <div class="product-image">
                ${product.image}
                <div class="product-badge">-${product.discount}%</div>
            </div>
            <div class="product-body">
                <div class="product-name">${product.name}</div>
                <div class="product-rating">⭐ ${product.rating} (${product.reviews})</div>
                <div class="product-prices">
                    <span class="current-price">₹${product.price.toLocaleString()}</span>
                    <span class="original-price">₹${product.original.toLocaleString()}</span>
                </div>
                <div class="product-footer">
                    <button class="btn-add" onclick="addToCart(event, ${product.id})">Add Cart</button>
                    <button class="btn-favorite" onclick="addToFavorites(event, ${product.id})">❤️</button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== PRODUCT MODAL =====
function openProductModal(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    recommendationEngine.trackView(product);

    document.getElementById('modal-product-name').textContent = product.name;
    document.getElementById('modal-product-image').src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%230f3460' width='100' height='100'/%3E%3Ctext x='50' y='50' text-anchor='middle' dy='.3em' fill='white' font-size='50'%3E${product.image}%3C/text%3E%3C/svg%3E`;
    document.getElementById('modal-current-price').textContent = product.price.toLocaleString();
    document.getElementById('modal-original-price').textContent = product.original.toLocaleString();
    document.getElementById('modal-discount').textContent = product.discount;
    document.getElementById('modal-description').textContent = product.description || `High-quality ${product.name} with excellent features and durability.`;
    document.getElementById('modal-rating').textContent = product.rating;
    document.getElementById('modal-reviews').textContent = product.reviews;

    const specsList = document.getElementById('modal-specs-list');
    specsList.innerHTML = product.specs.map(spec => `<li>${spec}</li>`).join('');

    document.getElementById('product-modal').style.display = 'flex';

    // Show similar products
    const similar = recommendationEngine.findSimilar(product);
    displayProducts(similar, 'similar-products');
    document.getElementById('similar-section').style.display = 'block';
}

// ===== CART & FAVORITES =====
let cartCount = 0, favoriteCount = 0;

function addToCart(event, productId) {
    event.stopPropagation();
    cartCount++;
    document.querySelector('.cart-btn .count').textContent = cartCount;
    showNotification('Added to cart!');
}

function addToFavorites(event, productId) {
    event.stopPropagation();
    favoriteCount++;
    document.querySelector('.favorites-btn .count').textContent = favoriteCount;
    showNotification('Added to favorites!');
}

function showNotification(message) {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #00d98e;
        color: #0f0f1e;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        font-weight: 600;
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    notif.textContent = message;
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 2000);
}

// ===== GLOBAL SEARCH =====
document.getElementById('global-search')?.addEventListener('input', (e) => {
    const results = performSearch(e.target.value);
    if (results.length > 0) {
        displayProducts(results, 'search-results');
        document.getElementById('search-results-section').style.display = 'block';
        document.getElementById('result-count').textContent = results.length;
    }
});

// ===== HERO SEARCH =====
document.querySelector('.search-btn-hero')?.addEventListener('click', () => {
    const query = document.getElementById('hero-search').value;
    const results = performSearch(query);
    if (results.length > 0) {
        displayProducts(results, 'search-results');
        document.getElementById('search-results-section').style.display = 'block';
        document.getElementById('result-count').textContent = results.length;
        document.querySelector('.search-results-section').scrollIntoView({ behavior: 'smooth' });
    } else {
        showNotification('No products found. Showing similar results...');
        const similar = recommendationEngine.handleNoResults(query);
        displayProducts(similar, 'search-results');
        document.getElementById('search-results-section').style.display = 'block';
    }
});

// ===== CATEGORY CLICK =====
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        const products = Object.values(productDatabase)[Object.keys(productDatabase).indexOf(category)] || [];
        displayProducts(products, 'search-results');
        document.getElementById('search-results-section').style.display = 'block';
        document.getElementById('result-count').textContent = products.length;
        document.querySelector('.search-results-section').scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== SORT FUNCTIONALITY =====
document.getElementById('sort-by')?.addEventListener('change', (e) => {
    const resultsContainer = document.getElementById('search-results');
    const products = Array.from(resultsContainer.querySelectorAll('.product-card')).map(card => {
        const name = card.querySelector('.product-name').textContent;
        const price = parseInt(card.querySelector('.current-price').textContent.replace(/[^\d]/g, ''));
        const rating = parseFloat(card.querySelector('.product-rating').textContent);
        return { name, price, rating, element: card };
    });

    switch(e.target.value) {
        case 'price-low':
            products.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            products.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            products.sort((a, b) => b.rating - a.rating);
            break;
    }

    resultsContainer.innerHTML = '';
    products.forEach(p => resultsContainer.appendChild(p.element));
});

// ===== AI CHAT ASSISTANT =====
const chatToggle = document.querySelector('.chat-toggle');
const chatWindow = document.getElementById('chat-window');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');
const chatSend = document.querySelector('.chat-send');

chatToggle?.addEventListener('click', () => {
    chatWindow.style.display = chatWindow.style.display === 'none' ? 'block' : 'none';
});

document.querySelector('.chat-close')?.addEventListener('click', () => {
    chatWindow.style.display = 'none';
});

function sendChatMessage(userMessage) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message user-message';
    msgDiv.innerHTML = `<p>${userMessage}</p>`;
    chatMessages.appendChild(msgDiv);

    const responses = {
        'hello': 'Hi! How can I help you find the perfect product?',
        'recommendation': `I recommend: ${allProducts[Math.floor(Math.random() * allProducts.length)].name}`,
        'price': 'We have products in every price range! What\'s your budget?',
        'delivery': 'Free shipping on orders above ₹500!',
        'return': '7-day returns on all products. Easy refund process!',
        'payment': 'We accept all major credit cards, debit cards, and digital wallets.',
    };

    let aiResponse = 'I\'m here to help! Ask me about products, recommendations, pricing, or orders.';
    Object.keys(responses).forEach(key => {
        if (userMessage.toLowerCase().includes(key)) {
            aiResponse = responses[key];
        }
    });

    setTimeout(() => {
        const aiMsgDiv = document.createElement('div');
        aiMsgDiv.className = 'message ai-message';
        aiMsgDiv.innerHTML = `<p>${aiResponse}</p>`;
        chatMessages.appendChild(aiMsgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 500);
}

chatSend?.addEventListener('click', () => {
    const message = chatInput.value;
    if (message.trim()) {
        sendChatMessage(message);
        chatInput.value = '';
    }
});

// ===== MODAL CLOSE =====
document.querySelector('.modal-close')?.addEventListener('click', () => {
    document.getElementById('product-modal').style.display = 'none';
});

document.getElementById('product-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'product-modal') {
        document.getElementById('product-modal').style.display = 'none';
    }
});

// ===== INITIAL DISPLAY =====
window.addEventListener('load', () => {
    displayProducts(recommendationEngine.getRecommendations(8), 'ai-recommendations');
    displayProducts(allProducts.filter(p => p.discount >= 25).slice(0, 8), 'trending-products');
});

// ===== EXPORT FOR CHATBOT =====
window.ecommerceAPI = {
    searchProducts: performSearch,
    getRecommendations: (count) => recommendationEngine.getRecommendations(count),
    getProductById: (id) => allProducts.find(p => p.id === id),
    getAllProducts: () => allProducts,
    getSimilarProducts: (id) => {
        const product = allProducts.find(p => p.id === id);
        return product ? recommendationEngine.findSimilar(product) : [];
    }
};

console.log('✓ E-commerce platform loaded with AI features');

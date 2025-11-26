// Nexus - JavaScript

// Data
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    // Validación simple (ejemplo)
    if(user === "admin" && pass === "1234"){
        alert("✅ Bienvenido " + user);
        document.getElementById("loginScreen").style.display = "none";
        document.getElementById("appContent").style.display = "block";
    } else {
        alert("❌ Usuario o contraseña incorrectos");
    }
});
const games = [
    
    {
        id: '1',
        title: 'Cyberpunk 2077',
        image: 'Cyberpunk.jpg',
        price: 59.99,
        discount: 30,
        platforms: ['pc', 'mobile', 'tablet'],
        genres: ['RPG', 'Acción'],
        crossBuy: true,
        crossProgression: true,
        owned: false
    },
    {
        id: '2',
        title: 'Roblox',
        image: 'OIP1.webp',
        price: 49.99,
        platforms: ['pc', 'tablet'],
        genres: ['RPG', 'Tycoon'],
        crossBuy: true,
        crossProgression: true,
        owned: true
    },
    {
        id: '3',
        title: 'Need for Speed',
        image: 'NFS.jpg',
        price: 39.99,
        discount: 50,
        platforms: ['pc', 'mobile', 'tablet'],
        genres: ['Carreras', 'Acción'],
        crossBuy: true,
        crossProgression: true,
        owned: false
    },
    {
        id: '4',
        title: 'Clash Royale',
        image: 'pou.jpg',
        price: 0,
        platforms: ['pc'],
        genres: ['RTS', 'CCG'],
        crossBuy: false,
        crossProgression: true,
        owned: true
    },
    {
        id: '5',
        title: 'Mortal Kombat 11',
        image: 'MK.webp',
        price: 44.99,
        discount: 20,
        platforms: ['pc', 'mobile', 'tablet'],
        genres: ['Lucha', 'Acción'],
        crossBuy: true,
        crossProgression: true,
        owned: false
    },
    {
        id: '6',
        title: 'Apex Legends',
        image: 'AL.webp',
        price: 0,
        platforms: ['pc', 'mobile', 'tablet'],
        genres: ['Battle Royale', 'Shooter'],
        crossBuy: true,
        crossProgression: true,
        owned: true
    }
];

const newsItems = [
    {
        id: '1',
        title: 'Nuevo Patch 2.1 - Cyberpunk 2077',
        summary: 'Mejoras de rendimiento y nuevas misiones disponibles para todos los jugadores.',
        category: 'update',
        image: 'Cyberpunk.jpg',
        date: 'Hace 2 horas',
        relatedGame: 'Cyberpunk 2077'
    },
    {
        id: '2',
        title: 'Exclusivo Nexus ONE: Beta de Project Horizon',
        summary: 'Acceso anticipado exclusivo para miembros con más de 5000 puntos ARCADE.',
        category: 'exclusive',
        image: 'Cap.png',
        date: 'Hace 5 horas'
    },
    {
        id: '3',
        title: 'Flash Sale: Indies Destacados -60%',
        summary: 'Ofertas especiales en 25 títulos indie aclamados por la crítica.',
        category: 'sale',
        image: 'Sales.png',
        date: 'Hace 1 día'
    },
    {
        id: '4',
        title: 'Lanzamiento: Elden Ring - Shadow of the Erdtree',
        summary: 'La expansión más esperada ya está disponible con Cross-Buy completo.',
        category: 'release',
        image: 'OIP2.webp',
        date: 'Hace 2 días'
    }
];

const platforms = [
    {
        id: 'steam',
        name: 'Steam',
        icon: '🎮',
        connected: true,
        gamesCount: 156,
        achievementsCount: 847,
        hoursPlayed: 1240
    },
    {
        id: 'xbox',
        name: 'Xbox Live',
        icon: '🎯',
        connected: true,
        gamesCount: 42,
        achievementsCount: 12450,
        hoursPlayed: 520
    },
    {
        id: 'playstation',
        name: 'PlayStation Network',
        icon: '🎪',
        connected: false
    },
    {
        id: 'epic',
        name: 'Epic Games',
        icon: '⚡',
        connected: false
    }
];

// State
let currentView = 'home';
let arcadePoints = 2847;
let currentStoreTab = 'all';
let currentNewsTab = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    setupNavigation();
    setupMobileMenu();
    setupTabs();
    renderFeaturedGames();
    renderStoreGames();
    renderLibraryGames();
    renderNews();
    renderPlatforms();
});

// Navigation
function setupNavigation() {
    // Desktop navigation
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.view;
            switchView(view);
            
            navButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
    
    // Mobile navigation
    const mobileNavButtons = document.querySelectorAll('.mobile-nav-btn');
    mobileNavButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const view = btn.dataset.view;
            switchView(view);
            
            mobileNavButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Close mobile menu
            document.getElementById('mobileMenu').classList.remove('active');
        });
    });
    
    // Profile button
    document.getElementById('profileBtn').addEventListener('click', () => {
        switchView('profile');
        document.querySelectorAll('.nav-btn, .mobile-nav-btn').forEach(b => b.classList.remove('active'));
    });
}

function setupMobileMenu() {
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        menuBtn.textContent = mobileMenu.classList.contains('active') ? '✕' : '☰';
    });
}

function switchView(view) {
    currentView = view;
    
    // Hide all views
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    
    // Show selected view
    const viewElement = document.getElementById(view + 'View');
    if (viewElement) {
        viewElement.classList.add('active');
    }
}

// Tabs
function setupTabs() {
    // News tabs
    const newsTabs = document.querySelectorAll('.news-hub .tab');
    newsTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            currentNewsTab = tab.dataset.tab;
            newsTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderNews();
        });
    });
    
    // Store tabs
    const storeTabs = document.querySelectorAll('[data-store-tab]');
    storeTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            currentStoreTab = tab.dataset.storeTab;
            storeTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderStoreGames();
        });
    });
}

// Game Card
function createGameCard(game) {
    const finalPrice = game.discount ? game.price * (1 - game.discount / 100) : game.price;
    
    return `
        <div class="game-card">
            <div class="game-image-container">
                <img src="${game.image}" alt="${game.title}" class="game-image">
                ${game.discount ? `<span class="game-discount badge badge-destructive">-${game.discount}%</span>` : ''}
                ${game.owned ? '<div class="game-owned">✓</div>' : ''}
            </div>
            <div class="game-content">
                <h3 class="game-title">${game.title}</h3>
                <div class="game-genres">
                    ${game.genres.map(genre => `<span class="badge badge-secondary">${genre}</span>`).join('')}
                </div>
                <div class="game-features">
                    ${game.crossBuy ? '<span class="badge badge-primary">Cross-Buy</span>' : ''}
                    ${game.crossProgression ? '<span class="badge badge-accent">Cross-Save</span>' : ''}
                </div>
                <div class="game-footer">
                    <div class="game-price">
                        ${game.discount ? `
                            <span class="price-original">$${game.price.toFixed(2)}</span>
                            <span class="price-final">$${finalPrice.toFixed(2)}</span>
                        ` : `
                            <span class="price-final">$${game.price === 0 ? 'Gratis' : game.price.toFixed(2)}</span>
                        `}
                    </div>
                    ${game.owned ? `
                        <button class="btn btn-primary" onclick="showNotification('Descargando ${game.title}...')">
                            ⬇️ Descargar
                        </button>
                    ` : `
                        <button class="btn btn-primary" onclick="purchaseGame('${game.id}')">
                            🛒 Comprar
                        </button>
                    `}
                </div>
            </div>
        </div>
    `;
}

// Render Games
function renderFeaturedGames() {
    const container = document.getElementById('featuredGames');
    const featuredGames = games.slice(0, 3);
    container.innerHTML = featuredGames.map(game => createGameCard(game)).join('');
}

function renderStoreGames() {
    const container = document.getElementById('storeGames');
    let filteredGames = games;
    
    if (currentStoreTab === 'crossbuy') {
        filteredGames = games.filter(g => g.crossBuy);
    } else if (currentStoreTab === 'sales') {
        filteredGames = games.filter(g => g.discount);
    } else if (currentStoreTab === 'new') {
        filteredGames = games.slice(0, 3);
    }
    
    container.innerHTML = filteredGames.map(game => createGameCard(game)).join('');
}

function renderLibraryGames() {
    const container = document.getElementById('libraryGames');
    const ownedGames = games.filter(g => g.owned);
    
    document.getElementById('libraryCount').textContent = `${ownedGames.length} juegos en tu colección`;
    
    if (ownedGames.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 0;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">📚</div>
                <h3>Tu biblioteca está vacía</h3>
                <p style="color: var(--nexus-muted); margin: 1rem 0;">
                    Explora la tienda para comenzar tu colección
                </p>
                <button class="btn btn-primary" onclick="switchView('store'); document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active')); document.querySelector('[data-view=store]').classList.add('active');">
                    Ir a la Tienda
                </button>
            </div>
        `;
    } else {
        container.innerHTML = ownedGames.map(game => createGameCard(game)).join('');
    }
}

// News
function renderNews() {
    const container = document.getElementById('newsContent');
    let filteredNews = newsItems;
    
    if (currentNewsTab === 'exclusive') {
        filteredNews = newsItems.filter(n => n.category === 'exclusive');
    } else if (currentNewsTab === 'sales') {
        filteredNews = newsItems.filter(n => n.category === 'sale');
    } else if (currentNewsTab === 'personalized') {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem 0; color: var(--nexus-muted);">
                <div style="font-size: 3rem; margin-bottom: 1rem;">✨</div>
                <p>Contenido personalizado basado en tus juegos y logros</p>
                <p style="font-size: 0.875rem; margin-top: 0.5rem;">Conecta más plataformas para mejorar las recomendaciones</p>
            </div>
        `;
        return;
    }
    
    const categoryIcons = {
        update: '📈',
        release: '✨',
        sale: '🏷️',
        exclusive: '⭐'
    };
    
    const categoryLabels = {
        update: 'Actualización',
        release: 'Lanzamiento',
        sale: 'Oferta',
        exclusive: 'Exclusivo'
    };
    
    const categoryClasses = {
        update: 'badge-primary',
        release: 'badge-accent',
        sale: 'badge-destructive',
        exclusive: 'badge-primary'
    };
    
    container.innerHTML = filteredNews.map(item => `
        <div class="news-item">
            <img src="${item.image}" alt="${item.title}" class="news-image">
            <div class="news-content">
                <div class="news-header">
                    <h4 class="news-title">${item.title}</h4>
                    <span class="badge ${categoryClasses[item.category]}">
                        ${categoryIcons[item.category]} ${categoryLabels[item.category]}
                    </span>
                </div>
                <p class="news-summary">${item.summary}</p>
                <div class="news-meta">
                    <span>📅 ${item.date}</span>
                    ${item.relatedGame ? `<span class="badge badge-secondary">${item.relatedGame}</span>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// Platforms
function renderPlatforms() {
    const containers = ['platformsList', 'platformsListProfile'];
    
    containers.forEach(containerId => {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        container.innerHTML = platforms.map(platform => `
            <div class="platform-item">
                <div class="platform-left">
                    <div class="platform-icon">${platform.icon}</div>
                    <div class="platform-info">
                        <div class="platform-name">
                            ${platform.name}
                            ${platform.connected ? '✓' : ''}
                        </div>
                        ${platform.connected && platform.gamesCount ? `
                            <div class="platform-stats">
                                ${platform.gamesCount} juegos • ${platform.achievementsCount.toLocaleString()} logros
                            </div>
                        ` : `
                            <div class="platform-status">No conectada</div>
                        `}
                    </div>
                </div>
                <div>
                    ${platform.connected ? `
                        <div class="toggle-switch active" onclick="togglePlatform('${platform.id}', this)"></div>
                    ` : `
                        <button class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.875rem;" onclick="connectPlatform('${platform.id}')">
                            🔗 Conectar
                        </button>
                    `}
                </div>
            </div>
        `).join('');
    });
}

// Actions
function purchaseGame(gameId) {
    const game = games.find(g => g.id === gameId);
    if (!game) return;
    
    const pointsEarned = Math.floor(game.price * 10);
    arcadePoints += pointsEarned;
    game.owned = true;
    
    updateArcadePoints();
    renderStoreGames();
    renderLibraryGames();
    
    showNotification(`¡${game.title} añadido a tu biblioteca!`, `+${pointsEarned} Puntos ARCADE ganados`);
}

function updateArcadePoints() {
    document.getElementById('arcadePointsHeader').textContent = arcadePoints.toLocaleString();
    document.getElementById('arcadePointsMain').textContent = arcadePoints.toLocaleString();
    document.getElementById('arcadePointsProfile').textContent = arcadePoints.toLocaleString();
    document.getElementById('arcadePointsMobile').textContent = arcadePoints.toLocaleString();
}

function openRedeemStore() {
    showNotification('Tienda de Intercambio ARCADE', 'Próximamente: descuentos exclusivos y contenido premium');
}

function connectPlatform(platformId) {
    const platform = platforms.find(p => p.id === platformId);
    if (!platform) return;
    
    platform.connected = true;
    platform.gamesCount = Math.floor(Math.random() * 100) + 20;
    platform.achievementsCount = Math.floor(Math.random() * 5000) + 1000;
    platform.hoursPlayed = Math.floor(Math.random() * 1000) + 100;
    
    renderPlatforms();
    showNotification(`${platform.name} conectado`, 'Tus datos han sido importados correctamente');
}

function togglePlatform(platformId, element) {
    const platform = platforms.find(p => p.id === platformId);
    if (!platform) return;
    
    platform.connected = !platform.connected;
    
    if (!platform.connected) {
        delete platform.gamesCount;
        delete platform.achievementsCount;
        delete platform.hoursPlayed;
    }
    
    renderPlatforms();
    showNotification(
        platform.connected ? `${platform.name} conectado` : `${platform.name} desconectado`,
        platform.connected ? 'Datos sincronizados' : 'Datos eliminados'
    );
}

// Particles
function triggerParticles() {
    const container = document.getElementById('particlesContainer');
    const rect = container.getBoundingClientRect();
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const angle = (i * Math.PI * 2) / 8;
        const distance = 100;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);
        particle.style.left = '50%';
        particle.style.top = '50%';
        
        container.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 600);
    }
}

// Notification
function showNotification(title, description = '') {
    const notification = document.getElementById('notification');
    
    notification.innerHTML = `
        <div class="notification-title">${title}</div>
        ${description ? `<div class="notification-description">${description}</div>` : ''}
    `;
    
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

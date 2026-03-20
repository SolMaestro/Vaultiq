// ============================================
// VAULTIQ — NFT MARKETPLACE
// Clean single-file implementation
// ============================================

// ── REAL NFT DATA ───────────────────────────

// ═══════════════════════════════════════════════════════════════════
// ALCHEMY NFT API CONFIGURATION
// ═══════════════════════════════════════════════════════════════════
// Get your free API key at: https://www.alchemy.com/
// Sign up → Create App (Ethereum Mainnet) → Copy API Key → Paste below

const ALCHEMY_API_KEY = 'k0j55fSc5-rrEMOdaBmJI';  // ← Your Alchemy API key

// Magic Eden API for Solana NFTs (no key needed - public endpoints)
// This works better than Shyft and requires no signup!

// NFT Collection Contract Addresses (Ethereum Mainnet)
const NFT_CONTRACTS = {
    'Bored Ape Yacht Club':  '0xBC4CA0EdA7647A8aB7C2061c2E118A18a936f13D',
    'Mutant Ape Yacht Club': '0x60E4d786628Fea6478F785A6d7e704777c86a7c6',
    'CryptoPunks':           '0xb47e3cd837dDF8e4c57F05d70Ab865de6e193BBB',
    'Azuki':                 '0xED5AF388653567Af2F388E6224dC7C4b3241C544',
    'Doodles':               '0x8a90CAb2b38dba80c64b7734e58Ee1dB38B8992e',
    'CloneX':                '0x49cF6f5d44E70224e2E23fDcdd2C053F30aDA28B',
    'World of Women':        '0xe785E82358879F061BC3dcAC6f0444462D4b5330',
    'Moonbirds':             '0x23581767a106ae21c074b2276D25e5C3e136a68b',
    'Art Blocks Curated':    '0xa7d8d9ef8D8Ce8992Df33D8b8CF4Aebabd5bD270',
    'VeeFriends':            '0xa3AEe8BcE55BEeA1951EF834b99f3Ac60d1ABeeB',
    'Pudgy Penguins':        '0xBd3531dA5CF5857e7CfAA92426877b022e612cf8',
    'Meebits':               '0x7Bd29408f11D2bFC23c34f18275bBf23bB716Bc7',
    'Cool Cats':             '0x1A92f7381B9F03921564a437210bB9396471050C',
    'XCOPY':                 '0x0000000000000000000000000000000000000000',  // Multiple contracts
    '10KTF':                 '0x7DaEC605E9e2a1717326eeDFd660601e2753A057'
};

// ═══════════════════════════════════════════════════════════════════
// NFT COLLECTIONS DATA
// ═══════════════════════════════════════════════════════════════════

const NFT_COLLECTIONS = [
    { name: 'Bored Ape Yacht Club', floor: 28.5, change: '+5.2%', positive: true,  blockchain: 'ethereum', symbol: 'Ξ' },
    { name: 'CryptoPunks',          floor: 45.8, change: '+3.1%', positive: true,  blockchain: 'ethereum', symbol: 'Ξ' },
    { name: 'Azuki',                floor: 12.3, change: '-1.8%', positive: false, blockchain: 'ethereum', symbol: 'Ξ' },
    { name: 'Mutant Ape Yacht Club',floor: 15.7, change: '+7.3%', positive: true,  blockchain: 'ethereum', symbol: 'Ξ' },
    { name: 'Doodles',              floor:  5.9, change: '+4.6%', positive: true,  blockchain: 'ethereum', symbol: 'Ξ' },
    { name: 'CloneX',               floor:  8.4, change: '+11.2%',positive: true,  blockchain: 'ethereum', symbol: 'Ξ' },
    { name: 'Moonbirds',            floor:  7.2, change: '-2.3%', positive: false, blockchain: 'ethereum', symbol: 'Ξ' },
    { name: 'Art Blocks Curated',   floor:  2.8, change: '+6.5%', positive: true,  blockchain: 'ethereum', symbol: 'Ξ' },
    { name: 'Pudgy Penguins',       floor:  9.1, change: '+8.7%', positive: true,  blockchain: 'ethereum', symbol: 'Ξ' },
    { name: 'Meebits',              floor:  4.5, change: '+2.1%', positive: true,  blockchain: 'ethereum', symbol: 'Ξ' },
    { name: 'DeGods',               floor: 245, change: '+9.3%',  positive: true,  blockchain: 'solana', symbol: '◎' },
    { name: 'y00ts',                floor:  98, change: '+12.5%', positive: true,  blockchain: 'solana', symbol: '◎' },
    { name: 'Okay Bears',           floor:  42, change: '-3.2%',  positive: false, blockchain: 'solana', symbol: '◎' },
    { name: 'SMB Gen2',             floor:  67, change: '+5.8%',  positive: true,  blockchain: 'solana', symbol: '◎' },
    { name: 'Mad Lads',             floor: 125, change: '+15.7%', positive: true,  blockchain: 'solana', symbol: '◎' },
    { name: 'Famous Fox Federation',floor:  35, change: '+7.2%',  positive: true,  blockchain: 'solana', symbol: '◎' },
    { name: 'Monkey Kingdom',       floor:  28, change: '-1.5%',  positive: false, blockchain: 'solana', symbol: '◎' },
    { name: 'Blockasset Legends',   floor:  55, change: '+4.3%',  positive: true,  blockchain: 'solana', symbol: '◎' }
];

const REAL_NFT_DATA = {
    ethereum: {
        art:         [
            { collection: 'Bored Ape Yacht Club', names: ['Bored Ape #1','Bored Ape #8817'] },
            { collection: 'CryptoPunks',          names: ['CryptoPunk #1','CryptoPunk #3100'] },
            { collection: 'Azuki',                names: ['Azuki #1','Azuki #420'] },
            { collection: 'World of Women',       names: ['World of Women #1'] },
            { collection: 'Pudgy Penguins',       names: ['Pudgy Penguin #1','Pudgy Penguin #100'] },
            { collection: 'Doodles',              names: ['Doodle #1','Doodle #420'] }
        ],
        gaming:      [
            { collection: 'Azuki',                names: ['Azuki #888','Azuki #2000'] },
            { collection: 'Bored Ape Yacht Club', names: ['Bored Ape #232','Bored Ape #5809'] },
            { collection: 'CryptoPunks',          names: ['CryptoPunk #8348','CryptoPunk #7804'] },
            { collection: 'Pudgy Penguins',       names: ['Pudgy Penguin #3000'] },
            { collection: 'Doodles',              names: ['Doodle #3689','Doodle #2420'] },
            { collection: 'World of Women',       names: ['World of Women #5000','World of Women #7000'] }
        ],
        music:       [
            { collection: 'World of Women',       names: ['World of Women #2000','World of Women #4000'] },
            { collection: 'CryptoPunks',          names: ['CryptoPunk #5217','CryptoPunk #6965'] },
            { collection: 'Bored Ape Yacht Club', names: ['Bored Ape #7090','Bored Ape #4670'] },
            { collection: 'Azuki',                names: ['Azuki #7777','Azuki #9999'] },
            { collection: 'Pudgy Penguins',       names: ['Pudgy Penguin #7000','Pudgy Penguin #8000'] },
            { collection: 'Doodles',              names: ['Doodle #5127'] }
        ],
        photography: [
            { collection: 'Pudgy Penguins',       names: ['Pudgy Penguin #4000','Pudgy Penguin #6000'] },
            { collection: 'Azuki',                names: ['Azuki #10000','Azuki #3000'] },
            { collection: 'CryptoPunks',          names: ['CryptoPunk #4000','CryptoPunk #7000'] },
            { collection: 'Bored Ape Yacht Club', names: ['Bored Ape #9000','Bored Ape #6000'] },
            { collection: 'World of Women',       names: ['World of Women #9999','World of Women #6000'] },
            { collection: 'Doodles',              names: ['Doodle #8000','Doodle #9999'] }
        ],
        sports:      [
            { collection: 'CryptoPunks',          names: ['CryptoPunk #8000','CryptoPunk #1234'] },
            { collection: 'World of Women',       names: ['World of Women #8000','World of Women #4000'] },
            { collection: 'Bored Ape Yacht Club', names: ['Bored Ape #7500'] },
            { collection: 'Azuki',                names: ['Azuki #3000','Azuki #6000'] },
            { collection: 'Pudgy Penguins',       names: ['Pudgy Penguin #5000','Pudgy Penguin #9000'] },
            { collection: 'Doodles',              names: ['Doodle #4000','Doodle #6000'] }
        ]
    },
    solana: {
        art:         [
            { collection: 'DeGods',     names: ['DeGod #1','DeGod #420'] },
            { collection: 'Mad Lads',   names: ['Mad Lad #1','Mad Lad #420','Mad Lad #888'] },
            { collection: 'Okay Bears', names: ['Okay Bear #1','Okay Bear #420','Okay Bear #1000'] }
        ],
        gaming:      [
            { collection: 'Mad Lads',   names: ['Mad Lad #1337','Mad Lad #2222'] },
            { collection: 'Okay Bears', names: ['Okay Bear #2500','Okay Bear #5000','Okay Bear #7777'] },
            { collection: 'DeGods',     names: ['DeGod #1337','DeGod #2222'] }
        ],
        music:       [
            { collection: 'Okay Bears', names: ['Okay Bear #8888','Okay Bear #3000'] },
            { collection: 'DeGods',     names: ['DeGod #3333','DeGod #6969'] },
            { collection: 'Mad Lads',   names: ['Mad Lad #6969','Mad Lad #9999','Mad Lad #5000'] }
        ],
        photography: [
            { collection: 'Mad Lads',   names: ['Mad Lad #3000','Mad Lad #7000'] },
            { collection: 'DeGods',     names: ['DeGod #5000','DeGod #888'] },
            { collection: 'Okay Bears', names: ['Okay Bear #9000','Okay Bear #8000','Okay Bear #6000'] }
        ],
        sports:      [
            { collection: 'DeGods',     names: ['DeGod #10000','DeGod #9999'] },
            { collection: 'Okay Bears', names: ['Okay Bear #4000','Okay Bear #5555'] },
            { collection: 'Mad Lads',   names: ['Mad Lad #2000','Mad Lad #4000','Mad Lad #8000'] }
        ]
    }
};

// ── NFT IMAGE FETCHING (ALCHEMY + HELIUS APIs) ──────────────
// Fetches real NFT images from Alchemy (Ethereum) and Helius (Solana)
// Falls back to robot avatars if API not configured or fails

// Image cache to avoid duplicate API calls
const imageCache = {};

// Known Solana collection addresses (for Helius API)
const SOLANA_COLLECTIONS = {
    'DeGods':                  'degods',
    'y00ts':                   'y00ts',
    'Mad Lads':                'mad_lads',
    'Okay Bears':              'okay_bears',
    'Solana Monkey Business':  'solana_monkey_business',
    'Famous Fox Federation':   'famous_fox_federation',
    'Monkey Kingdom':          'the_monkes',
    'Thugbirdz':               'thugbirdz',
    'Cets on Creck':           'cets_on_creck',
    'ABC':                     'abc',
    'Trippin Ape Tribe':       'trippin_ape_tribe',
    'Blockasset Legends':      'blockasset'
};

async function getImageForNFT(collection, name, id) {
    // Check cache first
    const cacheKey = `${collection}-${name}`;
    if (imageCache[cacheKey]) {
        return imageCache[cacheKey];
    }
    
    // Try Ethereum (Alchemy API)
    const ethContract = NFT_CONTRACTS[collection];
    if (ethContract && ALCHEMY_API_KEY !== 'YOUR_API_KEY_HERE') {
        try {
            const tokenIdMatch = name.match(/#(\d+)/);
            if (tokenIdMatch) {
                const tokenId = tokenIdMatch[1];
                const url = `https://eth-mainnet.g.alchemy.com/nft/v3/${ALCHEMY_API_KEY}/getNFTMetadata?contractAddress=${ethContract}&tokenId=${tokenId}&refreshCache=false`;
                
                const response = await fetch(url);
                const data = await response.json();
                
                let imageUrl = data.image?.cachedUrl || 
                               data.image?.originalUrl || 
                               data.image?.thumbnailUrl ||
                               data.media?.[0]?.gateway ||
                               data.media?.[0]?.thumbnail;
                
                if (imageUrl) {
                    if (imageUrl.startsWith('ipfs://')) {
                        imageUrl = imageUrl.replace('ipfs://', 'https://ipfs.io/ipfs/');
                    }
                    imageCache[cacheKey] = imageUrl;
                    return imageUrl;
                }
            }
        } catch (error) {
            console.warn(`Alchemy error for ${collection}:`, error.message);
        }
    }
    
    // Try Solana (Magic Eden API - public, no key needed)
    if (SOLANA_COLLECTIONS[collection]) {
        try {
            // Magic Eden public API - get collection stats which includes a sample image
            const collectionSlug = collection.toLowerCase().replace(/ /g, '_');
            const url = `https://api-mainnet.magiceden.dev/v2/collections/${collectionSlug}/stats`;
            
            const response = await fetch(url);
            const data = await response.json();
            
            // Get image from collection stats or use first listed NFT
            if (data.image) {
                imageCache[cacheKey] = data.image;
                return data.image;
            }
            
            // Fallback: try to get a sample NFT from the collection
            const listingsUrl = `https://api-mainnet.magiceden.dev/v2/collections/${collectionSlug}/listings?offset=0&limit=1`;
            const listingsResponse = await fetch(listingsUrl);
            const listings = await listingsResponse.json();
            
            if (listings && listings.length > 0 && listings[0].img) {
                imageCache[cacheKey] = listings[0].img;
                return listings[0].img;
            }
        } catch (error) {
            console.warn(`Magic Eden error for ${collection}:`, error.message);
        }
    }
    
    // Fallback to robot avatar
    return getRobotAvatar(collection, name, id);
}

// Fallback robot avatar generator (for Solana NFTs or API failures)
function getRobotAvatar(collection, name, id) {
    const seed = encodeURIComponent(collection + '-' + name);
    
    // Choose style based on collection type
    const styles = {
        'Bored Ape Yacht Club':  'bottts-neutral',
        'CryptoPunks':           'pixel-art',
        'Mutant Ape Yacht Club': 'bottts',
        'Art Blocks Curated':    'shapes',
        'Azuki':                 'avataaars',
        'DeGods':                'big-smile',
        'y00ts':                 'lorelei',
        'Okay Bears':            'fun-emoji',
        'Doodles':               'thumbs',
        'World of Women':        'micah',
        'VeeFriends':            'croodles',
        'Mad Lads':              'notionists',
        'ABC':                   'rings',
        'default':               'bottts-neutral'
    };
    
    const style = styles[collection] || styles['default'];
    
    // Color scheme based on blockchain
    const bgColors = collection.includes('ethereum') || collection.includes('Ethereum') 
        ? '1a2332,0a1929,627EEA'
        : '151c2c,14F195,1a2332';
    
    return `https://api.dicebear.com/7.x/${style}/svg?seed=${seed}&backgroundColor=${bgColors}&size=400`;
}

// ── APP STATE ───────────────────────────────

const state = {
    nfts: [],
    currentFilter: 'all',
    currentSort: 'recent',
    displayedNFTs: 18
};

// ── WALLET STATE ────────────────────────────

const wallet = {
    connected: false,
    address:   null,
    type:      null,   // 'MetaMask' | 'Phantom' | etc.
    chain:     null,   // 'ethereum' | 'solana'
    symbol:    null,   // 'Ξ' | '◎'
    provider:  null
};

// ── BOOT ────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    // Generate NFTs synchronously (images will load in background)
    generateNFTs();
    
    // Render everything immediately with placeholder images
    renderPriceTicker();
    setInterval(renderPriceTicker, 6000);
    renderTrendingCarousel();
    renderNotableCarousel();
    renderNFTs();
    renderAuctionsCarousel();
    animateStats();
    bindUIEvents();
    bindWalletEvents();
    syncWalletUI();
    
    console.log('🚀 Vaultiq ready — ' + state.nfts.length + ' NFTs loaded');
    
    // Load images in background without blocking
    loadNFTImages();
});

// ── NFT GENERATION ──────────────────────────

function generateNFTs() {
    let id = 1;
    ['ethereum','solana'].forEach(chain => {
        ['art','gaming','music','photography','sports'].forEach(cat => {
            REAL_NFT_DATA[chain][cat].forEach(col => {
                col.names.forEach(name => {
                    const isETH  = chain === 'ethereum';
                    // Apply 20% discount (0.8x multiplier) to all prices
                    const basePrice  = isETH
                        ? (Math.random() * 15 + 0.5)
                        : (Math.random() * 200 + 10);
                    const price  = (basePrice * 0.8).toFixed(isETH ? 2 : 0);
                    const usd    = isETH
                        ? (parseFloat(price) * 3000).toFixed(0)
                        : (parseFloat(price) * 90).toFixed(0);
                    
                    // Set robot avatar immediately so page renders fast
                    const initialImage = getRobotAvatar(col.collection, name, id);
                    
                    state.nfts.push({
                        id:         id++,
                        name:       name,
                        collection: col.collection,
                        category:   cat,
                        blockchain: chain,
                        symbol:     isETH ? 'Ξ' : '◎',
                        price, usd,
                        likes:      Math.floor(Math.random() * 800),
                        isAuction:  Math.random() > 0.72,
                        timeLeft:   Math.floor(Math.random() * 86400),
                        image:      initialImage,  // Robot avatar first, real image loads later
                        creator:    isETH
                            ? '0x' + Math.random().toString(16).slice(2,6) + '...' + Math.random().toString(16).slice(2,6)
                            : Math.random().toString(36).slice(2,6) + '...' + Math.random().toString(36).slice(2,6),
                        verified:   Math.random() > 0.3
                    });
                });
            });
        });
    });
    state.nfts.sort(() => Math.random() - 0.5);
}

// Load real images in background (non-blocking)
async function loadNFTImages() {
    console.log('🖼️ Loading real NFT images in background...');
    
    // Load images in larger batches for faster loading
    const batchSize = 15;  // Increased from 5
    for (let i = 0; i < state.nfts.length; i += batchSize) {
        const batch = state.nfts.slice(i, i + batchSize);
        
        await Promise.all(batch.map(async (nft) => {
            const realImage = await getImageForNFT(nft.collection, nft.name, nft.id);
            // Update image - accept both real and robot avatars
            if (realImage) {
                nft.image = realImage;
            }
        }));
        
        // Re-render ALL sections after every batch so images appear progressively
        renderNFTs();
        renderTrendingCarousel();
        renderNotableCarousel();
        renderAuctionsCarousel();
        
        // Reduced delay for faster loading
        await new Promise(resolve => setTimeout(resolve, 50));
    }
    
    console.log('✅ All NFT images loaded!');
}

// ── PRICE SYMBOL HELPER ─────────────────────
// Returns clean inline symbol — SVG Solana logo or Ξ text. No emojis.

function priceSymbol(blockchain) {
    if (blockchain === 'solana') {
        // Official Solana S mark as a crisp inline SVG
        return `<svg class="sol-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.5 16.5L7.5 19.5H19.5L15 15H3L4.5 16.5Z" fill="#14F195"/>
            <path d="M4.5 7.5L7.5 4.5H19.5L15 9H3L4.5 7.5Z"    fill="#14F195"/>
            <path d="M3 12L7.5 7.5H19.5L15 12L19.5 16.5H7.5L3 12Z" fill="#9945FF" opacity="0.0"/>
            <path d="M4.5 12H16.5L12 16.5H4.5L4.5 12Z"          fill="#14F195" opacity="0.7"/>
        </svg>`;
    }
    return `<span class="eth-symbol">Ξ</span>`;
}

// ── PRICE TICKER ────────────────────────────

function renderPriceTicker() {
    const el = document.getElementById('priceTicker');
    if (!el) return;
    const doubled = [...NFT_COLLECTIONS, ...NFT_COLLECTIONS];
    el.innerHTML = doubled.map(c => `
        <div class="ticker-item ${c.positive ? 'positive' : 'negative'}">
            <span class="collection-name">${c.name}</span>
            <span class="change">${c.change}</span>
            <span style="opacity:.45;font-size:.78rem;">${c.blockchain === 'ethereum' ? 'ETH' : 'SOL'}</span>
        </div>`).join('');
}

// ── CAROUSELS ───────────────────────────────

function collectionCard(col, idx) {
    // Generate unique avatar for collection
    const seed = encodeURIComponent(col.name);
    const bgColor = col.blockchain === 'ethereum' ? '627EEA' : '14F195';
    const avatarUrl = `https://api.dicebear.com/7.x/shapes/svg?seed=${seed}&backgroundColor=${bgColor}&size=80`;
    
    return `
    <div class="collection-card">
        <div class="collection-banner" style="background:linear-gradient(135deg, ${col.blockchain === 'ethereum' ? '#627EEA, #2081E2' : '#14F195, #00D4AA'});"></div>
        <div class="collection-avatar">
            <img src="${avatarUrl}" alt="${col.name}" loading="lazy">
        </div>
        <div class="collection-info">
            <h3 class="collection-name">${col.name}</h3>
            <p class="collection-floor">Floor: <span class="price">${priceSymbol(col.blockchain)}${col.floor}</span></p>
            <div style="font-size:.74rem;color:var(--text-muted);margin-top:4px;">
                ${col.blockchain === 'ethereum' ? 'Ethereum' : 'Solana'}
            </div>
        </div>
    </div>`;
}

function nftCard(nft, bidMode) {
    return `
    <div class="nft-card" onclick="openNFTModal(${nft.id})">
        <div class="nft-image">
            <img src="${nft.image}" alt="${nft.name}" loading="lazy">
            <button class="nft-favorite" onclick="event.stopPropagation();toggleFavorite(${nft.id})">♥</button>
            <div class="blockchain-badge ${nft.blockchain}"></div>
        </div>
        <div class="nft-info">
            <div class="nft-collection">${nft.collection}${nft.verified ? ' <span style="color:var(--primary-blue);">✓</span>' : ''}</div>
            <h3 class="nft-name">${nft.name}</h3>
            ${bidMode ? `<div class="nft-timer">${formatTimeLeft(nft.timeLeft)}</div>` : ''}
            <div class="nft-details">
                <div>
                    <div class="nft-price-label">${bidMode ? 'Current Bid' : 'Price'}</div>
                    <div class="nft-price">${priceSymbol(nft.blockchain)}${nft.price}<span class="nft-usd">($${nft.usd})</span></div>
                </div>
            </div>
            <button class="nft-action" onclick="event.stopPropagation();openWalletModal()">${bidMode ? 'Place Bid' : 'Buy Now'}</button>
        </div>
    </div>`;
}

function renderTrendingCarousel() {
    const el = document.getElementById('trendingCarousel');
    if (!el) return;
    
    // Get actual NFTs (one per collection) instead of just collection metadata
    const seenCollections = new Set();
    const trendingNFTs = state.nfts.filter(nft => {
        if (seenCollections.has(nft.collection)) return false;
        seenCollections.add(nft.collection);
        return seenCollections.size <= 8;
    });
    
    el.innerHTML = trendingNFTs.map((nft, idx) => {
        // Get collection metadata for floor price and change
        const collectionMeta = NFT_COLLECTIONS.find(c => c.name === nft.collection);
        const bannerGradient = nft.blockchain === 'ethereum' 
            ? 'linear-gradient(135deg, #627EEA, #2081E2)' 
            : 'linear-gradient(135deg, #14F195, #00D4AA)';
        
        return `
        <div class="trending-card">
            <div class="trending-banner" style="background:${bannerGradient};"></div>
            <div class="trending-avatar">
                <img src="${nft.image || ''}" alt="${nft.collection}" onerror="this.src='https://api.dicebear.com/7.x/shapes/svg?seed=${encodeURIComponent(nft.collection)}&backgroundColor=${nft.blockchain === 'ethereum' ? '627EEA' : '14F195'}'">
            </div>
            <div class="trending-info">
                <h4 class="trending-name">${nft.collection}</h4>
                <div class="trending-floor">
                    <span class="floor-label">Floor:</span>
                    <span class="floor-value">${priceSymbol(nft.blockchain)}${collectionMeta ? collectionMeta.floor : nft.price}</span>
                </div>
                <div class="trending-stats">
                    <span class="trending-change ${collectionMeta && collectionMeta.positive ? 'positive' : 'negative'}">${collectionMeta ? collectionMeta.change : '+0.0%'}</span>
                    <span class="trending-chain">${nft.blockchain === 'ethereum' ? 'ETH' : 'SOL'}</span>
                </div>
            </div>
        </div>`;
    }).join('');
    
    // Add scroll buttons functionality
    setupCarouselScroll('trendingCarousel', 'trendingPrev', 'trendingNext');
}

function renderNotableCarousel() {
    const el = document.getElementById('notableCarousel');
    if (!el) return;
    
    // Get ALL 90 NFTs (18 per category × 5 categories)
    const allNFTs = state.nfts.slice(0, 90);
    
    // Duplicate 2x for seamless 50% scroll
    const duplicated = [...allNFTs, ...allNFTs];
    
    el.innerHTML = duplicated.map((nft, idx) => {
        const collectionMeta = NFT_COLLECTIONS.find(c => c.name === nft.collection);
        const bannerGradient = nft.blockchain === 'ethereum' 
            ? 'linear-gradient(135deg, #627EEA, #2081E2)' 
            : 'linear-gradient(135deg, #14F195, #00D4AA)';
        
        return `
        <div class="notable-card">
            <div class="notable-banner" style="background:${bannerGradient};"></div>
            <div class="notable-avatar">
                <img src="${nft.image || ''}" alt="${nft.name}" onerror="this.src='https://api.dicebear.com/7.x/shapes/svg?seed=${encodeURIComponent(nft.collection + idx)}&backgroundColor=${nft.blockchain === 'ethereum' ? '627EEA' : '14F195'}'">
            </div>
            <div class="notable-info">
                <h5 class="notable-name">${nft.name}</h5>
                <div class="notable-floor">${priceSymbol(nft.blockchain)}${collectionMeta ? collectionMeta.floor : nft.price}</div>
                <div class="notable-stats">
                    <span class="notable-change ${collectionMeta && collectionMeta.positive ? 'positive' : 'negative'}">${collectionMeta ? collectionMeta.change : '+0.0%'}</span>
                    <span class="notable-chain">${nft.blockchain === 'ethereum' ? 'ETH' : 'SOL'}</span>
                </div>
            </div>
        </div>`;
    }).join('');
}

function renderAuctionsCarousel() {
    const el = document.getElementById('auctionsCarousel');
    if (!el) return;
    el.innerHTML = state.nfts.filter(n => n.isAuction).slice(0,12).map(n => nftCard(n,true)).join('');
}

// Carousel scroll functionality
function setupCarouselScroll(carouselId, prevBtnId, nextBtnId) {
    const carousel = document.getElementById(carouselId);
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);
    
    if (!carousel || !prevBtn || !nextBtn) return;
    
    const scrollAmount = 300;
    
    prevBtn.addEventListener('click', () => {
        carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
    
    nextBtn.addEventListener('click', () => {
        carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
}

// Infinite scroll for notable carousel
// function startNotableScroll() {
//     const carousel = document.getElementById('notableCarousel');
//     if (!carousel) return;
//     
//     // Wait for images to load before starting scroll
//     setTimeout(() => {
//         let scrollPosition = 0;
//         const scrollSpeed = 1.5; // Increased speed - scrolls LEFT (right to left)
//         let isPaused = false;
//         
//         // Pause on hover
//         carousel.addEventListener('mouseenter', () => { isPaused = true; });
//         carousel.addEventListener('mouseleave', () => { isPaused = false; });
//         
//         function scroll() {
//             if (!isPaused) {
//                 // Scroll to the RIGHT (increasing scrollLeft scrolls content leftward)
//                 scrollPosition += scrollSpeed;
//                 carousel.scrollLeft = scrollPosition;
//                 
//                 // Check if we've scrolled past the first set
//                 // Total width includes 3x duplication, so reset at 1/3 point
//                 const singleSetWidth = carousel.scrollWidth / 3;
//                 
//                 if (scrollPosition >= singleSetWidth) {
//                     // Seamlessly reset to start
//                     scrollPosition = 0;
//                     carousel.scrollLeft = 0;
//                 }
//             }
//             requestAnimationFrame(scroll);
//         }
//         
//         // Start scrolling immediately
//         scroll();
//     }, 500); // Small delay to ensure DOM is ready
// }
// 
// ── NFT GRID ────────────────────────────────

function renderNFTs() {
    let list = [...state.nfts];
    if (state.currentFilter !== 'all') list = list.filter(n => n.category === state.currentFilter);
    list = sortList(list, state.currentSort);
    const show = list.slice(0, state.displayedNFTs);
    const grid = document.getElementById('nftGrid');
    if (grid) grid.innerHTML = show.map(n => nftCard(n, false)).join('');
    // Always show — clicking opens wallet modal, not more cards
    const btn = document.getElementById('loadMoreBtn');
    if (btn) btn.style.display = 'inline-block';
}

function sortList(arr, by) {
    if (by === 'price-low')  return arr.sort((a,b) => parseFloat(a.price) - parseFloat(b.price));
    if (by === 'price-high') return arr.sort((a,b) => parseFloat(b.price) - parseFloat(a.price));
    if (by === 'popular')    return arr.sort((a,b) => b.likes - a.likes);
    return arr.sort((a,b) => b.id - a.id);
}

// ── UI EVENT BINDINGS ───────────────────────

function bindUIEvents() {
    // Mobile menu
    const menuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (menuBtn) menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('active'));

    // Search — live results with debounce
    const searchToggle  = document.getElementById('searchToggle');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchClose   = document.getElementById('searchClose');
    const searchInput   = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    function openSearch() {
        searchOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        setTimeout(() => searchInput && searchInput.focus(), 60);
    }

    function closeSearch() {
        searchOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
        if (searchInput)   searchInput.value = '';
        if (searchResults) searchResults.innerHTML = '';
    }

    if (searchToggle)  searchToggle.addEventListener('click', openSearch);
    if (searchClose)   searchClose.addEventListener('click', closeSearch);
    if (searchOverlay) searchOverlay.addEventListener('click', e => {
        if (e.target === searchOverlay) closeSearch();
    });

    // Debounced live search
    let searchTimer = null;
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            clearTimeout(searchTimer);
            const q = searchInput.value.trim();

            if (!q) {
                searchResults.innerHTML = `<div class="search-hint">Type to search NFTs, collections or categories</div>`;
                return;
            }

            // Small debounce so it doesn't fire on every single keystroke
            searchTimer = setTimeout(() => {
                const lower = q.toLowerCase();
                const hits = state.nfts.filter(n =>
                    n.name.toLowerCase().includes(lower) ||
                    n.collection.toLowerCase().includes(lower) ||
                    n.category.toLowerCase().includes(lower)
                ).slice(0, 8);

                if (!hits.length) {
                    searchResults.innerHTML = `<div class="search-no-results">No NFTs found for "<strong>${q}</strong>"</div>`;
                    return;
                }

                // Wipe and re-render so animations replay on every new search
                searchResults.innerHTML = hits.map(n => `
                    <div class="search-result-item" onclick="pickSearchResult(${n.id})">
                        <img class="search-result-img" src="${n.image}" alt="${n.name}" loading="lazy">
                        <div class="search-result-info">
                            <div class="search-result-name">${highlightMatch(n.name, q)}</div>
                            <div class="search-result-collection">${highlightMatch(n.collection, q)} · ${n.category}</div>
                        </div>
                        <div class="search-result-price">
                            ${priceSymbol(n.blockchain)}${n.price}
                        </div>
                        <div class="search-result-dot ${n.blockchain}"></div>
                    </div>`).join('');
            }, 80);  // 80ms debounce — near-instant but smooth
        });

        // Show hint when search first opens
        searchInput.addEventListener('focus', () => {
            if (!searchInput.value.trim()) {
                searchResults.innerHTML = `<div class="search-hint">Type to search NFTs, collections or categories</div>`;
            }
        });
    }

    // Category filters
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.currentFilter = btn.dataset.category;
            state.displayedNFTs = 15;
            renderNFTs();
        });
    });

    // Sort
    const sortSel = document.querySelector('.sort-select');
    if (sortSel) sortSel.addEventListener('change', e => { state.currentSort = e.target.value; renderNFTs(); });

    // Load More NFTs → opens wallet modal (button title stays "Load More NFTs")
    const loadMore = document.getElementById('loadMoreBtn');
    if (loadMore) loadMore.addEventListener('click', () => openWalletModal());

    // Trending carousel arrows
    const prev = document.getElementById('trendingPrev');
    const next = document.getElementById('trendingNext');
    const track = document.getElementById('trendingCarousel');
    if (prev && track) prev.addEventListener('click', () => track.scrollBy({left:-290,behavior:'smooth'}));
    if (next && track) next.addEventListener('click', () => track.scrollBy({left:290,behavior:'smooth'}));

    // NFT modal close
    const nftClose   = document.getElementById('nftModalClose');
    const nftOverlay = document.getElementById('nftModalOverlay');
    if (nftClose)   nftClose.addEventListener('click',   () => closeAnyModal('nftModal'));
    if (nftOverlay) nftOverlay.addEventListener('click', () => closeAnyModal('nftModal'));

    // Stats + Create nav → open wallet modal
    const navStats  = document.getElementById('navStats');
    const navCreate = document.getElementById('navCreate');
    if (navStats)  navStats.addEventListener('click',  e => { e.preventDefault(); openWalletModal(); });
    if (navCreate) navCreate.addEventListener('click', e => { e.preventDefault(); openWalletModal(); });

    // Hero buttons → open wallet modal
    const heroExplore = document.getElementById('heroExploreBtn');
    const heroCreate  = document.getElementById('heroCreateBtn');
    if (heroExplore) heroExplore.addEventListener('click', openWalletModal);
    if (heroCreate)  heroCreate.addEventListener('click',  openWalletModal);

    // Escape key
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            closeAnyModal('nftModal');
            closeAnyModal('walletModal');
            if (searchOverlay && searchOverlay.classList.contains('active')) closeSearch();
        }
    });

    // Stats animation
    animateStats();
}

// ── MODAL HELPERS ───────────────────────────

function openWalletModal() {
    const m = document.getElementById('walletModal');
    if (m) { m.classList.add('active'); document.body.style.overflow = 'hidden'; }
}

function closeAnyModal(id) {
    const m = document.getElementById(id);
    if (m) { m.classList.remove('active'); document.body.style.overflow = 'auto'; }
}

// ── NFT DETAIL MODAL ────────────────────────

function openNFTModal(id) {
    const nft = state.nfts.find(n => n.id === id);
    if (!nft) return;
    const body = document.getElementById('modalBody');
    body.innerHTML = `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:2rem;">
            <div>
                <img src="${nft.image}" style="width:100%;border-radius:16px;" alt="${nft.name}">
                <div class="blockchain-badge ${nft.blockchain}" style="position:relative;margin-top:1rem;display:inline-block;">
                    ${nft.blockchain === 'ethereum' ? 'Ethereum Network' : 'Solana Network'}
                </div>
            </div>
            <div>
                <div style="color:var(--primary-blue);font-weight:600;margin-bottom:.5rem;">
                    ${nft.collection}${nft.verified ? ' ✓' : ''}
                </div>
                <h2 style="font-size:1.8rem;margin-bottom:1rem;">${nft.name}</h2>
                <div style="background:var(--bg-card);padding:1.25rem;border-radius:12px;margin-bottom:1.25rem;">
                    <div style="color:var(--text-secondary);font-size:.85rem;margin-bottom:.25rem;">Current Price</div>
                    <div style="font-size:2rem;font-weight:700;display:flex;align-items:center;gap:4px;">${priceSymbol(nft.blockchain)}${nft.price}</div>
                    <div style="color:var(--text-secondary);">$${nft.usd} USD · ${nft.blockchain === 'ethereum' ? 'Ethereum' : 'Solana'}</div>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:.75rem;margin-bottom:1.25rem;">
                    <div style="background:var(--bg-card);padding:.75rem;border-radius:10px;">
                        <div style="color:var(--text-secondary);font-size:.8rem;">Creator</div>
                        <div style="font-weight:600;font-size:.82rem;">${nft.creator}</div>
                    </div>
                    <div style="background:var(--bg-card);padding:.75rem;border-radius:10px;">
                        <div style="color:var(--text-secondary);font-size:.8rem;">Category</div>
                        <div style="font-weight:600;text-transform:capitalize;">${nft.category}</div>
                    </div>
                    <div style="background:var(--bg-card);padding:.75rem;border-radius:10px;">
                        <div style="color:var(--text-secondary);font-size:.8rem;">Chain</div>
                        <div style="font-weight:600;">${nft.blockchain === 'ethereum' ? 'ETH' : 'SOL'}</div>
                    </div>
                </div>
                <div style="display:flex;gap:1rem;">
                    <button class="btn-primary" style="flex:1;">${nft.isAuction ? 'Place Bid' : 'Buy Now'}</button>
                    <button class="btn-secondary" style="width:48px;padding:0;font-size:1.2rem;">♥</button>
                </div>
                <div style="margin-top:1.25rem;padding:.9rem;background:var(--bg-card);border-radius:10px;border-left:3px solid ${nft.blockchain==='ethereum'?'var(--primary-blue)':'#14F195'};">
                    <div style="font-weight:600;font-size:.85rem;margin-bottom:.25rem;">💡 Wallet required to purchase</div>
                    <div style="font-size:.82rem;color:var(--text-secondary);">
                        ${nft.blockchain==='ethereum' ? 'Connect MetaMask, WalletConnect or Coinbase' : 'Connect Phantom, Solflare or Backpack'}
                    </div>
                </div>
            </div>
        </div>`;
    const m = document.getElementById('nftModal');
    m.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// ── WALLET EVENTS ───────────────────────────

function bindWalletEvents() {
    // Open wallet modal buttons
    const walletBtn = document.getElementById('walletBtn');
    if (walletBtn) walletBtn.addEventListener('click', openWalletModal);

    // Close wallet modal
    const walletClose   = document.getElementById('walletModalClose');
    const walletOverlay = document.getElementById('walletModalOverlay');
    if (walletClose)   walletClose.addEventListener('click',   () => closeAnyModal('walletModal'));
    if (walletOverlay) walletOverlay.addEventListener('click', () => closeAnyModal('walletModal'));

    // Disconnect button
    const disconnectBtn = document.getElementById('disconnectBtn');
    if (disconnectBtn) disconnectBtn.addEventListener('click', disconnectWallet);

    // Chain tab switching
    document.querySelectorAll('.wallet-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.wallet-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const isETH = tab.dataset.chain === 'ethereum';
            document.getElementById('ethereumWallets').style.display = isETH ? 'flex' : 'none';
            document.getElementById('solanaWallets').style.display   = isETH ? 'none' : 'flex';
        });
    });

    // Wallet option buttons (using data-wallet attribute)
    document.querySelectorAll('.wallet-option').forEach(btn => {
        btn.addEventListener('click', () => connectWallet(btn.dataset.wallet));
    });
}

// ── WALLET SIGNING ──────────────────────────
// Called after address obtained — makes the wallet pop up a SIGN window
// so the user explicitly authorises this session (standard Web3 pattern)

async function requestSignature(address, chain, provider) {
    const timestamp = new Date().toISOString();
    const message =
        `Welcome to Vaultiq!\n\n` +
        `Sign this message to verify you own this wallet and authorise your session.\n\n` +
        `This request will NOT trigger a blockchain transaction or cost any gas fees.\n\n` +
        `Wallet: ${address}\n` +
        `Issued: ${timestamp}`;

    try {
        showToast('🖊️ Please sign the message in your wallet...', 'info');

        if (chain === 'ethereum') {
            // eth_personal_sign — shows a human-readable popup in MetaMask / Coinbase
            const msgHex = '0x' + Array.from(
                new TextEncoder().encode(message),
                b => b.toString(16).padStart(2, '0')
            ).join('');
            await provider.request({
                method: 'personal_sign',
                params: [msgHex, address]
            });
        } else {
            // Solana wallets expose signMessage with a Uint8Array
            const encoded = new TextEncoder().encode(message);
            await provider.signMessage(encoded, 'utf8');
        }
        return true; // signature approved
    } catch (err) {
        // User rejected the sign request
        if (err.code === 4001 || err.code === -32603 || err.message?.includes('rejected')) {
            showToast('❌ Signature rejected — wallet not connected', 'error');
        } else {
            showToast('❌ Signing failed: ' + (err.message || 'unknown error'), 'error');
        }
        return false;
    }
}

// ── MOBILE DETECTION ────────────────────────

function isMobile() {
    return /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent);
}

// Opens the site inside a wallet's built-in browser via deep link.
// If the app is not installed, falls back to the app store page.
function openMobileDeepLink(deepLink, fallbackUrl) {
    // Try deep link first — wallet app intercepts it if installed
    window.location.href = deepLink;
    // After a short delay, if we're still here, wallet isn't installed
    setTimeout(() => {
        window.location.href = fallbackUrl;
    }, 1500);
}

// Builds the deep-link URL that tells a wallet's in-app browser
// to open YOUR site so window.ethereum / window.solana are injected.
function walletDeepLink(scheme, siteUrl) {
    // Remove protocol from site URL
    const cleanUrl = siteUrl.replace(/^https?:\/\//, '');
    return `${scheme}${cleanUrl}`;
}

// ── WALLET CONNECTION ───────────────────────

async function connectWallet(type) {
    const fns = {
        metamask:     connectMetaMask,
        coinbase:     connectCoinbase,
        rabby:        connectRabby,
        zerion:       connectZerion,
        core:         connectCore,
        walletconnect:connectWalletConnect,
        phantom:      connectPhantom,
        solflare:     connectSolflare,
        backpack:     connectBackpack
    };
    if (!fns[type]) { showToast('Unknown wallet', 'error'); return; }
    try { await fns[type](); }
    catch (e) {
        console.error(e);
        showToast(e.message || 'Connection failed', 'error');
    }
}

// ---- Ethereum ----

async function connectMetaMask() {
    let provider = null;

    if (window.ethereum?.providers?.length) {
        provider = window.ethereum.providers.find(p => p.isMetaMask && !p.isCoinbaseWallet);
    }
    if (!provider && window.ethereum?.isMetaMask) {
        provider = window.ethereum;
    }

    if (!provider) {
        if (isMobile()) {
            // Open site inside MetaMask's in-app browser — it injects window.ethereum
            showToast('Opening MetaMask...', 'info');
            openMobileDeepLink(
                walletDeepLink('https://metamask.app.link/dapp/', window.location.href),
                'https://metamask.io/download/'
            );
        } else {
            showToast('MetaMask extension not detected. Install it at metamask.io', 'error');
            window.open('https://metamask.io/download/', '_blank');
        }
        return;
    }
    try {
        const accounts = await provider.request({ method: 'eth_requestAccounts' });
        if (!accounts.length) return;
        const signed = await requestSignature(accounts[0], 'ethereum', provider);
        if (!signed) return;
        setWallet('MetaMask', accounts[0], 'ethereum', 'Ξ', provider);
        provider.on('accountsChanged', accs => accs.length ? updateAddress(accs[0]) : disconnectWallet());
        provider.on('chainChanged', () => location.reload());
    } catch(e) {
        if (e.code === 4001) showToast('Connection rejected by user', 'error'); else throw e;
    }
}

async function connectCoinbase() {
    let provider = null;

    if (window.ethereum?.providers?.length) {
        provider = window.ethereum.providers.find(p => p.isCoinbaseWallet);
    }
    if (!provider && window.coinbaseWalletExtension) {
        provider = window.coinbaseWalletExtension;
    }
    if (!provider && window.ethereum?.isCoinbaseWallet) {
        provider = window.ethereum;
    }

    if (!provider) {
        if (isMobile()) {
            showToast('Opening Coinbase Wallet...', 'info');
            openMobileDeepLink(
                walletDeepLink('https://go.cb-w.com/dapp?cb_url=', window.location.href),
                'https://www.coinbase.com/wallet/downloads'
            );
        } else {
            showToast('Coinbase Wallet extension not detected. Install at coinbase.com/wallet', 'error');
            window.open('https://www.coinbase.com/wallet', '_blank');
        }
        return;
    }
    try {
        const accounts = await provider.request({ method: 'eth_requestAccounts' });
        const signed = await requestSignature(accounts[0], 'ethereum', provider);
        if (!signed) return;
        setWallet('Coinbase Wallet', accounts[0], 'ethereum', 'Ξ', provider);
    } catch(e) {
        if (e.code === 4001) showToast('Connection rejected by user', 'error'); else throw e;
    }
}

async function connectRabby() {
    let provider = null;

    if (window.ethereum?.providers?.length) {
        provider = window.ethereum.providers.find(p => p.isRabby);
    }
    if (!provider && window.ethereum?.isRabby) {
        provider = window.ethereum;
    }

    if (!provider) {
        if (isMobile()) {
            // Rabby Mobile uses a standard dapp browser — open site URL directly
            showToast('Opening Rabby Mobile...', 'info');
            openMobileDeepLink(
                `rabby://dapp?url=${encodeURIComponent(window.location.href)}`,
                'https://rabby.io/'
            );
        } else {
            showToast('Rabby extension not detected. Install at rabby.io', 'error');
            window.open('https://rabby.io/', '_blank');
        }
        return;
    }
    try {
        const accounts = await provider.request({ method: 'eth_requestAccounts' });
        const signed = await requestSignature(accounts[0], 'ethereum', provider);
        if (!signed) return;
        setWallet('Rabby Wallet', accounts[0], 'ethereum', 'Ξ', provider);
    } catch(e) {
        if (e.code === 4001) showToast('Connection rejected by user', 'error'); else throw e;
    }
}

async function connectZerion() {
    let provider = null;

    if (window.ethereum?.providers?.length) {
        provider = window.ethereum.providers.find(p => p.isZerion);
    }
    if (!provider && window.ethereum?.isZerion) {
        provider = window.ethereum;
    }

    if (!provider) {
        if (isMobile()) {
            showToast('Opening Zerion...', 'info');
            openMobileDeepLink(
                `zerion://browser?url=${encodeURIComponent(window.location.href)}`,
                'https://zerion.io/download'
            );
        } else {
            showToast('Zerion extension not detected. Install at zerion.io', 'error');
            window.open('https://zerion.io/wallet', '_blank');
        }
        return;
    }
    try {
        const accounts = await provider.request({ method: 'eth_requestAccounts' });
        const signed = await requestSignature(accounts[0], 'ethereum', provider);
        if (!signed) return;
        setWallet('Zerion', accounts[0], 'ethereum', 'Ξ', provider);
    } catch(e) {
        if (e.code === 4001) showToast('Connection rejected by user', 'error'); else throw e;
    }
}

async function connectCore() {
    const provider = window.avalanche || window.ethereum;

    if (!provider) {
        if (isMobile()) {
            showToast('Opening Core Wallet...', 'info');
            openMobileDeepLink(
                `core://browser?url=${encodeURIComponent(window.location.href)}`,
                'https://core.app/download/'
            );
        } else {
            showToast('Core extension not detected. Install at core.app', 'error');
            window.open('https://core.app/', '_blank');
        }
        return;
    }
    try {
        const accounts = await provider.request({ method: 'eth_requestAccounts' });
        const signed = await requestSignature(accounts[0], 'ethereum', provider);
        if (!signed) return;
        setWallet('Core', accounts[0], 'ethereum', 'Ξ', provider);
    } catch(e) {
        if (e.code === 4001) showToast('Connection rejected by user', 'error'); else throw e;
    }
}

async function connectWalletConnect() {
    showToast('WalletConnect — scan QR in MetaMask or Trust Wallet mobile app', 'info');
}

// ---- Solana ----

async function connectPhantom() {
    const provider = window.phantom?.solana ?? window.solana;

    if (!provider?.isPhantom) {
        if (isMobile()) {
            // Phantom mobile: open site in Phantom's built-in browser
            showToast('Opening Phantom...', 'info');
            openMobileDeepLink(
                `https://phantom.app/ul/browse/${encodeURIComponent(window.location.href)}?ref=${encodeURIComponent(window.location.origin)}`,
                'https://phantom.app/download'
            );
        } else {
            showToast('Phantom extension not detected. Install it at phantom.app', 'error');
            window.open('https://phantom.app/', '_blank');
        }
        return;
    }
    try {
        const res = await provider.connect();
        const addr = res.publicKey.toString();
        const signed = await requestSignature(addr, 'solana', provider);
        if (!signed) return;
        setWallet('Phantom', addr, 'solana', '◎', provider);
        provider.on('accountChanged', pk => pk ? updateAddress(pk.toString()) : disconnectWallet());
    } catch(e) {
        if (e.code === 4001) showToast('Connection rejected by user', 'error'); else throw e;
    }
}

async function connectSolflare() {
    const provider = window.solflare;

    if (!provider?.isSolflare) {
        if (isMobile()) {
            showToast('Opening Solflare...', 'info');
            openMobileDeepLink(
                `solflare://browser?url=${encodeURIComponent(window.location.href)}`,
                'https://solflare.com/download'
            );
        } else {
            showToast('Solflare extension not detected. Install it at solflare.com', 'error');
            window.open('https://solflare.com/', '_blank');
        }
        return;
    }
    try {
        await provider.connect();
        const addr = provider.publicKey.toString();
        const signed = await requestSignature(addr, 'solana', provider);
        if (!signed) return;
        setWallet('Solflare', addr, 'solana', '◎', provider);
    } catch(e) {
        if (e.code === 4001) showToast('Connection rejected by user', 'error'); else throw e;
    }
}

async function connectBackpack() {
    const provider = window.backpack;

    if (!provider?.isBackpack) {
        if (isMobile()) {
            showToast('Opening Backpack...', 'info');
            openMobileDeepLink(
                `backpack://browser?url=${encodeURIComponent(window.location.href)}`,
                'https://www.backpack.app/download'
            );
        } else {
            showToast('Backpack extension not detected. Install it at backpack.app', 'error');
            window.open('https://www.backpack.app/', '_blank');
        }
        return;
    }
    try {
        await provider.connect();
        const addr = provider.publicKey.toString();
        const signed = await requestSignature(addr, 'solana', provider);
        if (!signed) return;
        setWallet('Backpack', addr, 'solana', '◎', provider);
    } catch(e) {
        if (e.code === 4001) showToast('Connection rejected by user', 'error'); else throw e;
    }
}

// ── WALLET STATE HELPERS ─────────────────────

function setWallet(type, address, chain, symbol, provider) {
    wallet.connected = true;
    wallet.type      = type;
    wallet.address   = address;
    wallet.chain     = chain;
    wallet.symbol    = symbol;
    wallet.provider  = provider;
    closeAnyModal('walletModal');
    syncWalletUI();
    showToast('✅ ' + type + ' connected!', 'success');
}

function updateAddress(addr) {
    wallet.address = addr;
    syncWalletUI();
    showToast('Account switched', 'info');
}

function disconnectWallet() {
    if (wallet.provider?.disconnect) wallet.provider.disconnect();
    wallet.connected = false;
    wallet.type = wallet.address = wallet.chain = wallet.symbol = wallet.provider = null;
    syncWalletUI();
    showToast('Wallet disconnected', 'info');
}

// syncWalletUI — the ONLY function that touches the navbar wallet elements
function syncWalletUI() {
    const connectBtn    = document.getElementById('walletBtn');
    const connectedBar  = document.getElementById('walletConnectedBar');
    const nameEl        = document.getElementById('connectedWalletName');
    const addrEl        = document.getElementById('connectedAddress');

    if (wallet.connected && wallet.address) {
        // hide connect button, show connected bar
        if (connectBtn)   connectBtn.style.display   = 'none';
        if (connectedBar) connectedBar.style.display  = 'flex';
        if (nameEl)       nameEl.textContent          = wallet.type;
        if (addrEl)       addrEl.textContent          = shorten(wallet.address);
    } else {
        // show connect button, hide connected bar
        if (connectBtn)   connectBtn.style.display   = 'inline-flex';
        if (connectedBar) connectedBar.style.display  = 'none';
    }
}

function shorten(addr) {
    return addr ? addr.slice(0,6) + '...' + addr.slice(-4) : '';
}

// ── UTILITIES ───────────────────────────────

function toggleFavorite(id) { showToast('Added to favorites ❤️', 'info'); }

function formatTimeLeft(s) {
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
    if (h > 24) return Math.floor(h/24) + 'd ' + (h%24) + 'h left';
    if (h > 0)  return h + 'h ' + m + 'm left';
    return m + 'm left';
}

function animateStats() {
    document.querySelectorAll('.stat-value').forEach(el => {
        const target = parseInt(el.dataset.target);
        let cur = 0;
        const step = target / 80;
        const t = setInterval(() => {
            cur += step;
            if (cur >= target) { el.textContent = fmt(target); clearInterval(t); }
            else                 el.textContent = fmt(Math.floor(cur));
        }, 20);
    });
}

function fmt(n) {
    if (n >= 1e6) return (n/1e6).toFixed(1) + 'M';
    if (n >= 1e3) return (n/1e3).toFixed(0) + 'K';
    return String(n);
}

function showToast(msg, type = 'info') {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.style.borderLeft = type === 'success' ? '4px solid var(--success)'
                       : type === 'error'   ? '4px solid var(--error)'
                       :                      '4px solid var(--primary-blue)';
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 4000);
}

// ── SEARCH HELPERS ───────────────────────────

function pickSearchResult(id) {
    const overlay = document.getElementById('searchOverlay');
    if (overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
        const inp = document.getElementById('searchInput');
        const res = document.getElementById('searchResults');
        if (inp) inp.value = '';
        if (res) res.innerHTML = '';
    }
    openNFTModal(id);
}

function highlightMatch(text, query) {
    if (!query) return text;
    const idx = text.toLowerCase().indexOf(query.toLowerCase());
    if (idx === -1) return text;
    return text.slice(0, idx) +
        `<mark style="background:rgba(32,129,226,0.28);color:inherit;border-radius:2px;padding:0 1px;">${text.slice(idx, idx + query.length)}</mark>` +
        text.slice(idx + query.length);
}

// ── GLOBAL EXPORTS (for any inline onclick still in HTML) ──
window.openWalletModal  = openWalletModal;
window.disconnectWallet = disconnectWallet;
window.openNFTModal     = openNFTModal;
window.connectWallet    = connectWallet;
window.pickSearchResult = pickSearchResult;

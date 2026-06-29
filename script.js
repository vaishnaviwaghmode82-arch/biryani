// // Function check karnyasaathi console test
// console.log("JavaScript file successfully connected! 🍛");
// Cart items store karnyasaathi empty array
let cart = [];

// 1. Cart madhe item add karnyache function
function addToCart(itemName, price) {
    cart.push({ name: itemName, price: price });
    
    // UI la sangaycha ki cart update jaliye
    updateCartUI();
}

// 2. Screen var cart display karnyache function
function updateCartUI() {
    // Header madhlya dynamic Cart (0) la update karne
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.innerText = cart.length;
    }
    
    const cartItemsElement = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    
    // Jar cart rikami asel tar default message dakhva
    if (cart.length === 0) {
        cartItemsElement.innerHTML = `<p class="empty-msg">Your cart is feeling a bit light! Add some biryani.</p>`;
        cartTotalElement.innerText = '0';
        return;
    }
    
    // List la clear karun navin items render karne
    cartItemsElement.innerHTML = '';
    let totalBill = 0;
    
    cart.forEach((item) => {
        const li = document.createElement('li');
        li.innerHTML = `<span>🍗 ${item.name}</span> <strong>₹${item.price}</strong>`;
        cartItemsElement.appendChild(li);
        totalBill += item.price;
    });
    
    // Total bill update karne
    cartTotalElement.innerText = totalBill;
}

// 3. Checkout (Order Place) karnyache function
function checkout() {
    if (cart.length === 0) {
        alert("Aadhi tumchi aavadti Biryani cart madhe add kara! 🍛");
    } else {
        const totalBill = document.getElementById('cart-total').innerText;
        alert(`Tumcha order received jala aahe! 🎉\nEkun Bill: ₹${totalBill}\n\nDelicious Biryani lavkarach pohochel! 🍛🚀`);
        
        // Order jalyavar cart parat zero karne
        cart = [];
        updateCartUI();
    }
}
// --- YOUTUBE POPUP CONTROLLER LOGIC ---
function openVideo(videoSrcID) {
    const modal = document.getElementById("videoModal");
    const player = document.getElementById("popupPlayer");
    
    // Auto-play trigger sets link
    player.src = `https://www.youtube.com/embed/${videoSrcID}?autoplay=1&rel=0`;
    modal.style.display = "flex";
}

function closeVideo() {
    const modal = document.getElementById("videoModal");
    const player = document.getElementById("popupPlayer");
    
    // Stop video and reset window
    player.src = "";
    modal.style.display = "none";
}

// --- FOOLPROOF INTERSECTION OBSERVER FOR DOTS ---
const cards = document.querySelectorAll('.sweet-card');
const dots = document.querySelectorAll('#sweetsDots .dot');
const wrapper = document.getElementById('sweetsWrapper');

if (cards.length > 0 && dots.length > 0 && wrapper) {
    
    // Configuration: tracks elements relative to the sweets wrapper container
    const observerOptions = {
        root: wrapper,
        rootMargin: '0px',
        threshold: 0.6 // Triggers when 60% of the card is visible inside the box
    };

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Find the index of the visible card among all cards
                const cardIndex = Array.from(cards).indexOf(entry.target);
                
                if (cardIndex !== -1) {
                    // Remove active class from all dots
                    dots.forEach(dot => dot.classList.remove('active'));
                    // Add active class to the matching dot
                    if (dots[cardIndex]) {
                        dots[cardIndex].classList.add('active');
                    }
                }
            }
        });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Start observing each individual sweet card
    cards.forEach(card => observer.observe(card));
}// --- THE ULTIMATE PERCENTAGE-BASED SCROLL DOTS FIX ---
const wrapper = document.getElementById('sweetsWrapper');
const dots = document.querySelectorAll('#sweetsDots .dot');

if (wrapper && dots.length > 0) {
    wrapper.addEventListener('scroll', () => {
        // Calculate total scrollable width
        const maxScroll = wrapper.scrollWidth - wrapper.clientWidth;
        if (maxScroll <= 0) return;

        // Get current scroll percentage (0 to 1)
        const scrollPercent = wrapper.scrollLeft / maxScroll;

        // Map percentage to the correct dot index
        let activeIndex = Math.round(scrollPercent * (dots.length - 1));

        // Update the dots instantly
        dots.forEach((dot, index) => {
            if (index === activeIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    });
}
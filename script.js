document.addEventListener('DOMContentLoaded', () => {
    // 1. Preloader
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 1500); // 1.5s delay for premium feel
    });

    // 2. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenu.innerHTML = navLinks.classList.contains('active') ? 
            '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });

    // 4. Interactive Trip Planner
    const plannerForm = document.getElementById('trip-planner-form');
    const resultDiv = document.getElementById('planner-result');

    const destinationData = {
        'Cold-Adventure': {
            name: 'Iceland Highlands',
            cost: '$2500',
            time: 'October to March',
            attractions: 'Northern Lights, Ice Caves, Black Sand Beaches',
            packing: 'Thermal layers, Waterproof boots, Heavy parka',
            weather: '-5°C to 5°C, Snowy & Windy',
            img: 'https://images.unsplash.com/photo-1476610182048-b716bba518e4?auto=format&fit=crop&w=800'
        },
        'Moderate-Luxury': {
            name: 'Swiss Alps (St. Moritz)',
            cost: '$4500+',
            time: 'June to September',
            attractions: 'Alpine Lakes, Luxury Spas, Scenic Train Rides',
            packing: 'Smart casual, Light jacket, Hiking shoes',
            weather: '15°C to 25°C, Sunny & Fresh',
            img: 'https://images.unsplash.com/photo-1531210483974-4f8c1f33fd35?auto=format&fit=crop&w=800'
        },
        'Hot-Relaxing': {
            name: 'Bora Bora, French Polynesia',
            cost: '$3500+',
            time: 'May to October',
            attractions: 'Overwater Bungalows, Reef Snorkeling, Private Beaches',
            packing: 'Swimwear, Reef-safe Sunscreen, Linen outfits',
            weather: '28°C to 30°C, Tropical & Humid',
            img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800'
        },
        'Moderate-Cultural': {
            name: 'Kyoto, Japan',
            cost: '$2800',
            time: 'April (Cherry Blossoms) or November',
            attractions: 'Fushimi Inari-taisha, Kinkaku-ji, Gion District',
            packing: 'Walking shoes, Camera, Pocket WiFi',
            weather: '12°C to 22°C, Mild & Pleasant',
            img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800'
        },
        'Hot-Family': {
            name: 'Dubai, UAE',
            cost: '$2200',
            time: 'November to March',
            attractions: 'Burj Khalifa, Desert Safari, Legoland Dubai',
            packing: 'Light cotton clothes, Sunglasses, Sun hat',
            weather: '25°C to 35°C, Sunny & Dry',
            img: 'https://images.unsplash.com/photo-1512453979798-5ea444f888e2?auto=format&fit=crop&w=800'
        }
    };

    plannerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const budget = document.getElementById('budget-input').value;
        const weather = document.getElementById('weather-input').value;
        const type = document.getElementById('type-input').value;
        
        // Logical key for selection
        let key = `${weather}-${type}`;
        
        // Fallback for types not explicitly mapped
        if (!destinationData[key]) {
            key = `${weather}-Relaxing`; // Default to relaxing if no specific match
        }
        if (!destinationData[key]) {
            key = 'Hot-Relaxing'; // Final fallback
        }

        const data = destinationData[key];
        
        resultDiv.innerHTML = `
            <div class="result-header">
                <h3>Our Recommendation: ${data.name}</h3>
                <span class="badge badge-orange">Matched 99%</span>
            </div>
            <div class="result-body grid-2">
                <div class="result-img">
                    <img src="${data.img}" alt="${data.name}" style="width:100%; border-radius:10px; height:300px; object-fit:cover;">
                </div>
                <div class="result-details">
                    <p><strong><i class="fas fa-calendar-check"></i> Best Time:</strong> ${data.time}</p>
                    <p><strong><i class="fas fa-dollar-sign"></i> Estimated Cost:</strong> ${data.cost}</p>
                    <p><strong><i class="fas fa-sun"></i> Weather:</strong> ${data.weather}</p>
                    <p><strong><i class="fas fa-landmark"></i> Top Attractions:</strong> ${data.attractions}</p>
                    <div class="packing-list" style="margin-top:15px; padding:15px; background:rgba(0,0,0,0.05); border-radius:8px;">
                        <strong><i class="fas fa-briefcase"></i> Packing Checklist:</strong>
                        <p style="font-size:0.9rem; margin-top:5px;">${data.packing}</p>
                    </div>
                </div>
            </div>
        `;
        
        resultDiv.classList.remove('hidden');
        resultDiv.scrollIntoView({ behavior: 'smooth' });
    });

    // 5. Budget Calculator
    const calcBtn = document.getElementById('calculate-total');
    calcBtn.addEventListener('click', () => {
        const flight = parseFloat(document.getElementById('calc-flight').value) || 0;
        const hotel = parseFloat(document.getElementById('calc-hotel').value) || 0;
        const nights = parseInt(document.getElementById('calc-nights').value) || 0;
        const daily = parseFloat(document.getElementById('calc-daily').value) || 0;
        
        const hotelTotal = hotel * nights;
        const foodTotal = daily * (nights + 1);
        const grandTotal = flight + hotelTotal + foodTotal;
        
        // Animate count up
        const resultEl = document.getElementById('total-result');
        let current = 0;
        const step = grandTotal / 50;
        const timer = setInterval(() => {
            current += step;
            if (current >= grandTotal) {
                resultEl.innerText = `$${Math.round(grandTotal)}`;
                clearInterval(timer);
            } else {
                resultEl.innerText = `$${Math.round(current)}`;
            }
        }, 20);
    });

    // 6. Currency Converter
    const amountInput = document.getElementById('usd-amount');
    const currencySelect = document.getElementById('target-currency');
    const convOutput = document.getElementById('conv-output');
    
    const rates = {
        'PKR': 278.5,
        'EUR': 0.92,
        'GBP': 0.79,
        'AED': 3.67,
        'JPY': 150.2
    };

    function updateConversion() {
        const usd = parseFloat(amountInput.value) || 0;
        const curr = currencySelect.value;
        const converted = (usd * rates[curr]).toLocaleString();
        convOutput.innerText = `${converted} ${curr}`;
    }

    amountInput.addEventListener('input', updateConversion);
    currencySelect.addEventListener('change', updateConversion);

    // 7. Trip Countdown
    const countdownDate = new Date();
    countdownDate.setDate(countdownDate.getDate() + 30); // 30 days from now

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = countdownDate - now;
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').innerText = days.toString().padStart(2, '0');
        document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
        document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();

    // 8. Scroll Animations (Reveal)
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // 9. FAQ Accordion
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            item.classList.toggle('active');
            
            // Close other items
            document.querySelectorAll('.accordion-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            const icon = header.querySelector('i');
            icon.classList.toggle('fa-plus');
            icon.classList.toggle('fa-minus');
        });
    });

    // 10. Form Submissions
    const bookingForm = document.getElementById('booking-form');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = bookingForm.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Sending Inquiry...';
        btn.disabled = true;
        
        setTimeout(() => {
            alert('Your inquiry has been sent successfully! Our travel expert will contact you within 24 hours.');
            bookingForm.reset();
            btn.innerText = originalText;
            btn.disabled = false;
        }, 2000);
    });

    const newsletterForm = document.querySelector('.newsletter-form');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for subscribing! Check your email for exclusive travel deals.');
        newsletterForm.reset();
    });

    // Live Chat Notification
    setTimeout(() => {
        const chat = document.getElementById('live-chat');
        chat.style.boxShadow = '0 0 20px 5px rgba(255, 159, 28, 0.6)';
        setTimeout(() => {
            chat.style.boxShadow = '0 10px 20px rgba(255, 159, 28, 0.4)';
        }, 1000);
    }, 5000);
});

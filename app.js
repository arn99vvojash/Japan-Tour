document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // --- MOBILE NAV DRAWER ---
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
  });

  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('open');
      navMenu.classList.remove('open');
    });
  });

  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });


  // --- SAKURA CANVAS FALLING PETALS ANIMATION ---
  const canvas = document.getElementById('sakura-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const petalCount = 40;
    const petals = [];

    // Sakura petal image drawer using path
    function drawPetal(x, y, r, angle, size) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      
      // Draw sakura petal shape
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-size, -size * 1.5, -size * 1.5, size * 0.5, 0, size * 1.8);
      ctx.bezierCurveTo(size * 1.5, size * 0.5, size, -size * 1.5, 0, 0);
      
      // Soft cherry blossom pink/rose gradients
      const grad = ctx.createRadialGradient(0, 0, 0, 0, size, size);
      grad.addColorStop(0, '#ff9ebb');
      grad.addColorStop(1, '#ff6b8b');
      ctx.fillStyle = grad;
      ctx.shadowColor = 'rgba(255, 107, 139, 0.2)';
      ctx.shadowBlur = 4;
      ctx.fill();
      ctx.restore();
    }

    class Petal {
      constructor() {
        this.reset();
        this.y = Math.random() * height; // Start at random height initially
      }

      reset() {
        this.x = Math.random() * width;
        this.y = -20;
        this.size = Math.random() * 6 + 6;
        this.speedY = Math.random() * 1.2 + 0.8;
        this.speedX = Math.random() * 0.8 - 0.2;
        this.angle = Math.random() * Math.PI;
        this.angleSpeed = Math.random() * 0.02 - 0.01;
        this.swing = Math.random() * 1.5;
        this.swingSpeed = Math.random() * 0.01 + 0.005;
        this.swingAngle = Math.random() * 100;
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.swingAngle) * this.swing;
        this.swingAngle += this.swingSpeed;
        this.angle += this.angleSpeed;

        if (this.y > height + 20 || this.x < -20 || this.x > width + 20) {
          this.reset();
        }
      }

      draw() {
        drawPetal(this.x, this.y, this.size, this.angle, this.size);
      }
    }

    for (let i = 0; i < petalCount; i++) {
      petals.push(new Petal());
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);
      petals.forEach(petal => {
        petal.update();
        petal.draw();
      });
      requestAnimationFrame(animate);
    }
    animate();
  }


  // --- CUSTOM CURSOR FOLLOW TRACKER ---
  const cursor = document.getElementById('customCursor');
  const follower = document.getElementById('cursorFollower');
  let isTouch = false;

  if (window.matchMedia('(pointer: coarse)').matches) {
    isTouch = true;
    if (cursor) cursor.style.display = 'none';
    if (follower) follower.style.display = 'none';
  }

  if (!isTouch && cursor && follower) {
    let mX = 0, mY = 0;
    let fX = 0, fY = 0;

    document.addEventListener('mousemove', (e) => {
      mX = e.clientX;
      mY = e.clientY;
      cursor.style.left = mX + 'px';
      cursor.style.top = mY + 'px';
    });

    function followAnimation() {
      const lerp = 0.12;
      fX += (mX - fX) * lerp;
      fY += (mY - fY) * lerp;
      
      follower.style.left = fX + 'px';
      follower.style.top = fY + 'px';
      
      requestAnimationFrame(followAnimation);
    }
    followAnimation();

    const hoverItems = document.querySelectorAll('a, button, input, select, textarea, .selector-btn, .dest-card');
    hoverItems.forEach(item => {
      item.addEventListener('mouseenter', () => {
        cursor.classList.add('hovered');
        follower.classList.add('hovered');
      });
      item.addEventListener('mouseleave', () => {
        cursor.classList.remove('hovered');
        follower.classList.remove('hovered');
      });
    });
  }


  // --- 3D CARD HOVER TILT PHYSICS ---
  const tiltContainers = document.querySelectorAll('.tilt-card-container');
  tiltContainers.forEach(container => {
    const card = container.querySelector('.tilt-card');
    if (!card) return;

    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      // Calculate rotation bounds (-8deg to 8deg)
      const rotateY = -((x / rect.width) * 16 - 8);
      const rotateX = ((y / rect.height) * 16 - 8);
      
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    container.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  });


  // --- SCROLL REVEAL OBSERVER ---
  const reveals = document.querySelectorAll('.reveal, .reveal-clip');
  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  reveals.forEach(r => scrollObserver.observe(r));


  // --- CURRENCY SWITCHER (USD / JPY) ---
  const currToggle = document.getElementById('currencyToggle');
  const currUSD = document.getElementById('currUSD');
  const currJPY = document.getElementById('currJPY');

  const price1 = document.getElementById('price1');
  const price2 = document.getElementById('price2');
  const price3 = document.getElementById('price3');
  const symbol1 = document.getElementById('symbol1');
  const symbol2 = document.getElementById('symbol2');
  const symbol3 = document.getElementById('symbol3');

  let activeCurrency = 'USD'; // 'USD' or 'JPY'

  // Rates mapping
  const rates = {
    USD: [1999, 3499, 6999],
    JPY: [220000, 385000, 770000]
  };

  function updatePrices(currency) {
    activeCurrency = currency;
    currToggle.classList.toggle('active', currency === 'JPY');
    currUSD.classList.toggle('active', currency === 'USD');
    currJPY.classList.toggle('active', currency === 'JPY');

    const symbol = currency === 'USD' ? '$' : '¥';
    const list = rates[currency];

    symbol1.textContent = symbol;
    symbol2.textContent = symbol;
    symbol3.textContent = symbol;

    animatePriceChange(price1, list[0]);
    animatePriceChange(price2, list[1]);
    animatePriceChange(price3, list[2]);

    // Also update dynamic boarding ticket price if active JPY
    updateBoardingTicketPrice();
  }

  function animatePriceChange(element, target) {
    let current = parseInt(element.textContent.replace(/,/g, ''), 10);
    const duration = 250;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const val = Math.round(current + (target - current) * progress);
      element.textContent = val.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    }
    requestAnimationFrame(frame);
  }

  if (currToggle) {
    currToggle.addEventListener('click', () => {
      updatePrices(activeCurrency === 'USD' ? 'JPY' : 'USD');
    });
    currUSD.addEventListener('click', () => { if (activeCurrency === 'JPY') updatePrices('USD'); });
    currJPY.addEventListener('click', () => { if (activeCurrency === 'USD') updatePrices('JPY'); });
  }


  // --- ITINERARY TOUR BUILDER DATABASE ---
  const itineraries = {
    'spring-tradition': [
      { day: 1, title: 'Kyoto Sanctuary Arrival', desc: 'Settle into a traditional Gion machiya guest house. Enjoy private matcha tea ceremony and welcome dinner.' },
      { day: 3, title: 'Philosophy Walk & Pagoda Tour', desc: 'Walk under cherry blossoms along the Philosophers Path. Visit Nanzen-ji Zen gardens and golden pavilion Kinkaku-ji.' },
      { day: 5, title: 'Nara Sacred Deer Sanctuary', desc: 'Walk through Nara park shrines under pink petals, and explore the gigantic Todai-ji wood temple.' },
      { day: 7, title: 'Uji Matcha Plantations', desc: 'Traditional tea leaf harvesting and premium tea tasting by the historical riversides of Uji.' }
    ],
    'spring-neon': [
      { day: 1, title: 'Shibuya Neon Gateway', desc: 'Arrive in Tokyo, explore Shibuya night sky crossings, and dine at neon-lit high rises.' },
      { day: 3, title: 'Shinjuku Sakura Night Park', desc: 'Witness glowing cherry blossoms under laser light installations at Shinjuku Gyoen park.' },
      { day: 5, title: 'Akihabara Cyber Arcade Crawl', desc: 'Custom retro gaming tour, high tech VR sessions, and futuristic maid cafes.' },
      { day: 7, title: 'Odaiba Digital Arts Museum', desc: 'Immerse into teamLab futuristic light projection gardens and giant Gundam statue.' }
    ],
    'spring-foodie': [
      { day: 1, title: 'Tsukiji Morning Seafood Tour', desc: 'Taste fresh uni, grilled oysters, and sweet tamagoyaki under sakura blossom decorations.' },
      { day: 3, title: 'Kyoto Kaiseki Tradition', desc: 'Savor a multi-course seasonal dinner overlooking lantern-lit Kamogawa river.' },
      { day: 5, title: 'Osaka Sizzling Street Feasts', desc: 'Dotonbori late-night crawlers: fresh takoyaki grills and okonomiyaki pancake cooking.' },
      { day: 7, title: 'Uji Tea & Wagashi Workshop', desc: 'Handcraft seasonal sakura-themed wagashi sweets and whisk matching matcha bowls.' }
    ],
    'spring-nature': [
      { day: 1, title: 'Fuji Reflection Lake Stay', desc: 'Check into a premium lakefront lodge with clear morning views of Mount Fuji peaks.' },
      { day: 3, title: 'Blossom Valleys Hike', desc: 'Day hikes around Arakurayama Sengen shrine under sakura blossoms frame Fuji views.' },
      { day: 5, title: 'Hakone Onsen Springs', desc: 'Relax in natural outdoor hot spring waters lined with wild forest blossoms.' },
      { day: 7, title: 'Izu Coastline Scenic Rail', desc: 'Cliffs and seaside cherry blossom train tracks on the scenic Izu Peninsula loop.' }
    ],
    'summer-tradition': [
      { day: 1, title: 'Gion Matsuri preparations', desc: 'Yukata styling sessions, walking local markets during float decoration stages.' },
      { day: 3, title: 'Sumo Club Morning Training', desc: 'Special VIP access to view traditional sumo wrestlers practicing in Ryogoku.' },
      { day: 5, title: 'Kiyomizu-dera Evening Lanterns', desc: 'Special summer pagoda lights festival overlooking Kyoto city forest heights.' },
      { day: 7, title: 'Arashiyama Bamboo Lantern walk', desc: 'Traditional walking tracks under illuminated summer green bamboo poles.' }
    ],
    'summer-neon': [
      { day: 1, title: 'Roppongi Hills Sunset Skydeck', desc: 'Take in panoramic skyscraper maps of Tokyo while modern DJ beats play.' },
      { day: 3, title: 'Harajuku Fashion Hub', desc: 'Vibrant boutique lines, giant cotton candy, and cyber Kawaii clothing stores.' },
      { day: 5, title: 'Shibuya Crossing Laser Show', desc: 'Watch high tech screen displays syncing night media art around global hubs.' },
      { day: 7, title: 'Odaiba Bay Fireworks Cruise', desc: 'Traditional houseboats with high-tech audio-visual fireworks syncing.' }
    ],
    'summer-foodie': [
      { day: 1, title: 'Yakitori Alleyways night tour', desc: 'Smoky grilled skewers under railway arch alleys of Yurakucho.' },
      { day: 3, title: 'Cold Soba noodle workshop', desc: 'Roll traditional buckwheat noodles from scratch and dip them in soy-mirin dashi.' },
      { day: 5, title: 'Takoyaki Masterclass Osaka', desc: 'Flip hot octopus balls on copper iron boards with local street food stars.' },
      { day: 7, title: 'Kakigori Ice Lounge Tokyo', desc: 'Indulge in fluffy shaved ice towers drizzled with premium Uji matcha syrups.' }
    ],
    'summer-nature': [
      { day: 1, title: 'Hokkaido Lavender Fields', desc: 'Take in purple flower seas extending miles inside Furano valley tracks.' },
      { day: 3, title: 'Climbing Mount Fuji Sacred Trail', desc: 'Guided twilight hike to watch the sun rise from above the clouds.' },
      { day: 5, title: 'Nagano Alpine Retreat', desc: 'High elevation hikes along Kamikochi river valleys surrounded by Alps.' },
      { day: 7, title: 'Hokkaido Thermal Stream Bath', desc: 'Natural forest river beds flowing with warm therapeutic volcanic waters.' }
    ],
    'autumn-tradition': [
      { day: 1, title: 'Kyoto Maple Forest Arrival', desc: 'Settle in near Tofuku-ji temple gates surrounded by scarlet autumn maple trees.' },
      { day: 3, title: 'Arashiyama River Boat Cruise', desc: 'Traditional hand-steered wood boats sailing maple leaf valleys.' },
      { day: 5, title: 'Nara Maple Shrines walk', desc: 'Walk ancient cedar woods and feed bowing deer amidst falling red leaves.' },
      { day: 7, title: 'Koyasan Temple Stay night', desc: 'Join Buddhist monks in morning prayers and eat seasonal shojin ryori.' }
    ],
    'autumn-neon': [
      { day: 1, title: 'Tokyo Skyline Illumination', desc: 'Watch skyscrapers lit in warm autumn golds from high observation platforms.' },
      { day: 3, title: 'Shinjuku Golden Gai crawl', desc: 'Cozy historical bars matching modern night cocktails and neon displays.' },
      { day: 5, title: 'Roppongi Maple Tree illumination', desc: 'Walk neon streets framed by glowing copper maples and architectural spots.' },
      { day: 7, title: 'Ginza Tech Art gallery', desc: 'Modern digital installations depicting shifting leaves inside upscale spaces.' }
    ],
    'autumn-foodie': [
      { day: 1, title: 'Matsutake mushroom harvest', desc: 'Hunt rare autumn truffles in cedar forests, cooked over traditional clay grills.' },
      { day: 3, title: 'Kyoto Autumn Kaiseki feast', desc: 'Multi-course culinary plates showcasing persimmons, ginkgo, and grilled trout.' },
      { day: 5, title: 'Osaka Izakaya Autumn special', desc: 'Warm sake pairings with seasonal sweet potato tempura and slow-cooked hotpots.' },
      { day: 7, title: 'Sake Brewery tasting tour', desc: 'Visit historic wooden barrel breweries during autumn rice harvest batches.' }
    ],
    'autumn-nature': [
      { day: 1, title: 'Nikko Waterfall Red Foliage', desc: 'Hike mountain bridges overlooking Kegon falls framed by red maple canopies.' },
      { day: 3, title: 'Fuji Maple Leaf Corridor', desc: 'Walk under tunnels of glowing red maple arches reflecting on Kawaguchi Lake.' },
      { day: 5, title: 'Hakone Ropeway Cablecar', desc: 'Float over volcanic sulfur streams with autumn hills and Mt. Fuji views.' },
      { day: 7, title: 'Kurobe Gorge Autumn Rail', desc: 'Take open air train carriages traversing deep mountain gorges under red trees.' }
    ],
    'winter-tradition': [
      { day: 1, title: 'Golden Pavilion in Snow', desc: 'View Kinkaku-ji temple coated in white snow, glowing gold against white backdrops.' },
      { day: 3, title: 'Shirakawa-go Snow Village', desc: 'Stay in steep thatched-roof houses lit in winter snow nights.' },
      { day: 5, title: 'Zen Meditation Temple Snow', desc: 'Deep quiet breathing under heated kotatsu tables inside historical Kyoto halls.' },
      { day: 7, title: 'Hida-Takayama Old Town walks', desc: 'Snow-covered timber streets, traditional sake samplings, and lacquer crafts.' }
    ],
    'winter-neon': [
      { day: 1, title: 'Tokyo Winter Illumination loop', desc: 'Million-bulb light display paths along Roppongi Keyakizaka street.' },
      { day: 3, title: 'Odaiba Cyber Snow arcade', desc: 'Indoor digital games, projection mapping snowstorms, and massive VR zones.' },
      { day: 5, title: 'Shinjuku Hotpot night crawl', desc: 'Explore glowing alleys of Omoide Yokocho to find traditional nabe dining.' },
      { day: 7, title: 'Ginza Luxury Snow design', desc: 'Modern window setups showcasing winter fashion matching architectural neon.' }
    ],
    'winter-foodie': [
      { day: 1, title: 'Osaka Crab feast night', desc: 'Taste giant snow crab legs cooked as sashimi, grilled tempura, and hotpot soup.' },
      { day: 3, title: 'Sukiyaki Ryokan Dinner', desc: 'Thinly sliced marbled A5 wagyu cooked in sweet soy broth with winter greens.' },
      { day: 5, title: 'Oden street food stalls', desc: 'Comfort hot broths with slow cooked daikon, fishcakes, and eggs in Kyoto.' },
      { day: 7, title: 'Warm Sake & Yakitori night', desc: 'Cozy up in small Tokyo bars with slow charcoal grills and local spirits.' }
    ],
    'winter-nature': [
      { day: 1, title: 'Snow Monkey Onsen springs', desc: 'Watch wild macaques bathing in warm steam springs at Jigokudani.' },
      { day: 3, title: 'Sapporo Snow Sculpture tour', desc: 'Giant towers sculpted of pure ice depicting temples and characters in Sapporo.' },
      { day: 5, title: 'Niseko Powder Snow ski', desc: 'Experience world-class soft skiing and snowboard runs across Hokkaido hills.' },
      { day: 7, title: 'Hokkaido Ice Village resort', desc: 'Sip cocktails inside cups crafted of pure ice in glowing blue igloo bars.' }
    ]
  };

  const builderButtons = document.querySelectorAll('.selector-btn');
  const journalTitle = document.getElementById('journalTitle');
  const journalMeta = document.getElementById('journalMeta');
  const journalBody = document.getElementById('journalBody');

  let activeSeason = 'spring';
  let activeVibe = 'tradition';

  function updateItinerary() {
    const key = `${activeSeason}-${activeVibe}`;
    const data = itineraries[key];

    // Clear journal body
    journalBody.innerHTML = '';

    // Update Headers
    const seasonText = activeSeason.charAt(0).toUpperCase() + activeSeason.slice(1);
    const vibeText = activeVibe.charAt(0).toUpperCase() + activeVibe.slice(1);
    journalTitle.textContent = `Curated ${seasonText} Expedition`;
    journalMeta.textContent = `${vibeText} Focus // 7 Days Custom Itinerary`;

    // Append steps with a staggered fade-in animation
    data.forEach((step, idx) => {
      const stepEl = document.createElement('div');
      stepEl.className = 'itinerary-step';
      stepEl.style.opacity = '0';
      stepEl.style.transform = 'translateY(15px)';
      stepEl.style.transition = 'all 0.4s ease';

      // Decide icon colors based on vibe
      let nodeClass = '';
      if (activeSeason === 'spring') nodeClass = 'sakura';
      
      stepEl.innerHTML = `
        <div class="step-node ${nodeClass}">${step.day}</div>
        <div class="step-content">
          <span class="step-day-title">Day ${step.day}: ${step.title}</span>
          <p class="step-desc">${step.desc}</p>
        </div>
      `;

      journalBody.appendChild(stepEl);

      // Trigger animation frame
      setTimeout(() => {
        stepEl.style.opacity = '1';
        stepEl.style.transform = 'translateY(0)';
      }, idx * 120);
    });

    // Add estimated cost summary at the end
    const priceRange = {
      tradition: { usd: '$2,990', jpy: '¥330,000' },
      neon: { usd: '$3,250', jpy: '¥360,000' },
      foodie: { usd: '$2,800', jpy: '¥310,000' },
      nature: { usd: '$3,500', jpy: '¥390,000' }
    };
    
    const cost = priceRange[activeVibe];
    const costText = activeCurrency === 'USD' ? cost.usd : cost.jpy;

    const summaryEl = document.createElement('div');
    summaryEl.className = 'step-price-estimate';
    summaryEl.style.opacity = '0';
    summaryEl.style.transition = 'opacity 0.6s ease';
    summaryEl.innerHTML = `Estimated Base Cost: <span style="color: var(--accent-sakura); font-size: 1.1rem;">${costText}</span> / person`;
    
    journalBody.appendChild(summaryEl);
    
    setTimeout(() => {
      summaryEl.style.opacity = '1';
    }, data.length * 120);
  }

  // Bind controls
  builderButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-type');
      const val = btn.getAttribute('data-value');

      // Toggle active states on siblings
      const siblingButtons = document.querySelectorAll(`.selector-btn[data-type="${type}"]`);
      siblingButtons.forEach(s => s.classList.remove('active'));
      btn.classList.add('active');

      if (type === 'season') activeSeason = val;
      if (type === 'vibe') activeVibe = val;

      updateItinerary();
    });
  });

  // Run initial itinerary population
  updateItinerary();


  // --- BOOKING ESTIMATOR & DIGITAL PASS LOGIC ---
  const bkName = document.getElementById('bkName');
  const bkEmail = document.getElementById('bkEmail');
  const bkPackage = document.getElementById('bkPackage');
  const bkTravelers = document.getElementById('bkTravelers');
  const bkDate = document.getElementById('bkDate');

  const tckPassenger = document.getElementById('tckPassenger');
  const tckDate = document.getElementById('tckDate');
  const tckSize = document.getElementById('tckSize');
  const tckPackage = document.getElementById('tckPackage');
  const tckPrice = document.getElementById('tckPrice');
  const tckClass = document.getElementById('tckClass');
  const tckSeat = document.getElementById('tckSeat');
  const tckRef = document.getElementById('tckRef');
  const tckDestCode = document.getElementById('tckDestCode');
  const tckDestName = document.getElementById('tckDestName');

  // Helper map for packages
  const packageMeta = {
    'Cultural Explorer': { code: 'UKY', name: 'Kyoto Pagodas', price: 1999, class: 'Economy', seat: 'CAR-08F' },
    'Classic Immersion': { code: 'HKN', name: 'Hakone Onsen', price: 3499, class: 'Business', seat: 'CAR-04A' },
    'Signature Luxury': { code: 'CTS', name: 'Sapporo Peaks', price: 6999, class: 'First Class', seat: 'VIP-01A' }
  };

  // Convert USD rate to JPY rate based on toggle
  function convertPrice(usdPrice) {
    if (activeCurrency === 'USD') {
      return `$${(usdPrice).toLocaleString()}`;
    } else {
      // Scale by JPY conversion rate used in our pricing block
      const scalingFactor = 220000 / 1999; // approx 110 JPY to USD equivalent inside package scale
      return `¥${Math.round(usdPrice * scalingFactor).toLocaleString()}`;
    }
  }

  function updateBoardingTicketPrice() {
    const pkg = bkPackage.value;
    const travelers = parseInt(bkTravelers.value || 1, 10);
    const meta = packageMeta[pkg];
    if (meta && tckPrice) {
      const total = meta.price * travelers;
      tckPrice.textContent = convertPrice(total);
    }
  }

  function updateBoardingTicket() {
    // Passenger Name
    if (tckPassenger) {
      tckPassenger.textContent = bkName.value.trim() || 'Alex Rivera';
    }

    // Departure Date
    if (tckDate && bkDate.value) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      const parsedDate = new Date(bkDate.value);
      tckDate.textContent = isNaN(parsedDate) ? bkDate.value : parsedDate.toLocaleDateString('en-US', options);
    }

    // Group Size
    if (tckSize) {
      const pax = parseInt(bkTravelers.value || 1, 10);
      tckSize.textContent = `${pax < 10 ? '0' + pax : pax} Pax`;
    }

    // Package details
    const pkg = bkPackage.value;
    const meta = packageMeta[pkg];
    if (meta) {
      if (tckPackage) tckPackage.textContent = pkg;
      if (tckClass) tckClass.textContent = meta.class;
      if (tckSeat) tckSeat.textContent = meta.seat;
      if (tckDestCode) tckDestCode.textContent = meta.code;
      if (tckDestName) tckDestName.textContent = meta.name;
      
      // Dynamic Total price calculation
      updateBoardingTicketPrice();
    }
  }

  // Bind real-time input fields
  if (bkName) bkName.addEventListener('input', updateBoardingTicket);
  if (bkEmail) bkEmail.addEventListener('input', updateBoardingTicket);
  if (bkPackage) bkPackage.addEventListener('change', updateBoardingTicket);
  if (bkTravelers) bkTravelers.addEventListener('input', updateBoardingTicket);
  if (bkDate) bkDate.addEventListener('input', updateBoardingTicket);

  // Initialize booking estimator ticket details
  updateBoardingTicket();

  // Handle pricing button triggers (when clicking Select Package card buttons)
  window.selectPackage = function(packageName, basePrice) {
    if (bkPackage) {
      bkPackage.value = packageName;
      updateBoardingTicket();
      
      // Scroll to booking form smoothly
      const bookSec = document.getElementById('book');
      if (bookSec) {
        bookSec.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Generate random values for tickets
  function randomizeTicketCodes() {
    if (tckRef) {
      const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      const ref = letters.charAt(Math.floor(Math.random() * 26)) + '-' + Math.floor(1000 + Math.random() * 9000) + letters.charAt(Math.floor(Math.random() * 26));
      tckRef.textContent = ref;
    }
  }
  randomizeTicketCodes();


  // --- BOOKING FORM SUBMISSION ---
  const bookingForm = document.getElementById('bookingForm');
  const bookingSuccess = document.getElementById('bookingSuccess');
  const submitBookingBtn = document.getElementById('submitBookingBtn');
  const resetBookingBtn = document.getElementById('resetBookingBtn');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Animate submit button
      submitBookingBtn.disabled = true;
      submitBookingBtn.querySelector('span').textContent = 'Confirming Reservation...';
      
      // Simulate booking reservation api call
      setTimeout(() => {
        // Toggle Active Class for Overlay
        if (bookingSuccess) bookingSuccess.classList.add('active');
      }, 1200);
    });
  }

  if (resetBookingBtn) {
    resetBookingBtn.addEventListener('click', () => {
      if (bookingForm) bookingForm.reset();
      if (bookingSuccess) bookingSuccess.classList.remove('active');
      
      submitBookingBtn.disabled = false;
      submitBookingBtn.querySelector('span').textContent = 'Generate Ticket & Book';
      
      randomizeTicketCodes();
      updateBoardingTicket();
    });
  }


  // --- NEWSLETTER FORM SUBMISSION ---
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      const btn = newsletterForm.querySelector('button');
      
      btn.disabled = true;
      btn.innerHTML = '<i data-lucide="loader-2" class="animate-spin" style="width: 14px; height: 14px;"></i>';
      if (typeof lucide !== 'undefined') lucide.createIcons();
      
      setTimeout(() => {
        btn.innerHTML = '<i data-lucide="check" style="color: #00f5a0; width: 14px; height: 14px;"></i>';
        if (typeof lucide !== 'undefined') lucide.createIcons();
        input.value = '';
        input.placeholder = 'Subscribed!';
        input.disabled = true;
        
        setTimeout(() => {
          input.disabled = false;
          input.placeholder = 'explorer@travel.com';
          btn.disabled = false;
          btn.innerHTML = '<i data-lucide="chevron-right"></i>';
          if (typeof lucide !== 'undefined') lucide.createIcons();
        }, 3000);
      }, 1000);
    });
  }
});

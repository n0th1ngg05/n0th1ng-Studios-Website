// Application data
const appData = {
  // All your appData remains the same...
  aboutText: "n0th1ng Studios is a Kolkata-based multimedia production house, delivering top-tier visual experiences through high-end video editing and real-time VFX. Founded by Humza Ahmad, the studio blends cinematic storytelling with technical precision — from artist-led shows to arena-scale college fests. Here are some of our services.",
  founderHighlight: "Founded by Humza Ahmad | @itz__hu_mz.a_a",
  aboutServices: [
    {
      title: "Video Editing & Aftermovies",
      description: "From concept to final cut, we specialize in cinematic editing styles that capture emotion, energy, and event narratives. Whether it's a fast-paced music event or a sentimental cultural fest, our aftermovies are designed to leave a lasting impression and drive viewership across platforms."
    },
    {
      title: "Post Production & Graphic Design",
      description: "We offer a comprehensive suite of post-production services including color grading, motion graphics, overlays, and social media cutdowns. Our design team delivers branding-aligned visual assets that enhance event promotion and engagement."
    },
    {
      title: "Cinematic Production & Direction",
      description: "We create cinematic experiences that go beyond simple visuals. From directing and choreography to full-scale film production, our team crafts compelling stories that captivate audiences. Whether it’s a short film, music video, or branded narrative, we bring ideas to life with precision, creativity, and cinematic flair.",
    },
    {
      title: "Web Development",
      description: "We build futuristic, high-performance websites that blend sleek design with powerful code. From dynamic portfolios to scalable platforms, our creations are fast, secure, and give your brand a bold cyber-inspired presence online."
    },
    {
      title: "LED Console Operations",
      description: "We manage advanced LED setups using platforms like Resolume Arena, ensuring seamless playback and synchronized outputs for multi-screen visual layouts. From VJ loops to pre-programmed timelines, we handle everything from cueing to troubleshooting live scenarios."
    },
    {
      title: "Event Visuals & Production",
      description: "Our team builds custom visual journeys tailored to the event's theme and lineup. From stage-synced animations to surface-mapped graphics, we provide real-time playback solutions that elevate performances and enhance audience immersion."
    },
    {
      title: "Technical Setup & Media Support",
      description: "We collaborate with light, sound, and stage vendors to deliver technically accurate and time-bound visual setups. Our services include projector mapping, media server deployment, HDMI/SDI routing, and real-time visual debugging during showtime."
    },
    {
      title: "Visual Effects (VFX)",
      description: "We bring creative ideas to life using industry-standard VFX techniques—from subtle enhancements to dramatic visual transformations. Our VFX pipeline is optimized for event-focused content, allowing rapid turnaround without compromising on quality."
    }
  ],
services: [
  {
    id: 'media-production',
    title: 'Creative Media Production',
    description: 'From concept development to final delivery, we craft cinematic content that captures stories with impact. Our expertise spans video editing, aftermovies, promos, reels, and event highlights, optimized for platforms like YouTube, Instagram, and brand campaigns. Designed to maximize engagement and create lasting impressions.',
    video: 'creative-media.mp4'
  },
  {
    id: 'events',
    title: 'Event Management & Planning',
    description: 'We deliver seamless end to end event experiences from artist and influencer coordination to stage design, logistics, and on-ground execution. Whether it’s a high-energy music festival, a corporate gala, or a college fest, our planning ensures creativity, precision, and memorable audience experiences.',
    video: 'events.mp4'
  },
  {
    id: 'vfx',
    title: 'Visual Design & VFX',
    description: 'We specialize in high-impact visuals that elevate any production. Our services include motion graphics, realtime LED visuals, stage-synced animations, and cinematic VFX for both live shows and digital content. Perfect for events, marketing campaigns, and brand storytelling.',
    video: 'vfx.mp4'
  },
  {
    id: 'marketing',
    title: 'Digital & Influencer Marketing',
    description: 'Boost your brand presence with targeted digital strategies. We create engaging campaigns, manage social media growth, and collaborate with influencers to amplify reach. From pre-event hype to post-event engagement, our marketing ensures visibility and measurable impact across platforms.',
    video: 'marketing.mp4'
  },
  {
    id: 'printing',
    title: 'Innovation & 3D Solutions',
    description: 'Transform ideas into tangible experiences with our 3D printing and prototyping services. From stage set models to customized builds, we deliver precise, innovative solutions that blend creativity with technology helping brands and events stand out with unique physical assets.',
    video: 'printing.mp4'
  },
  {
    id: 'film',
    title: 'Cinematic Production & Direction',
    description: 'From concept ideation to on set execution, we bring cinematic visions to life. Our expertise covers filmmaking, directing, choreography, and full scale production, ensuring every frame is crafted with purpose. Perfect for short films, brand stories, music videos, and high-impact visual narratives.',
    video: 'film.mp4'
  }
],
  portfolio: [
    {
      title: "ASETK - Teacher's Day", 
      client: "Amity University Kolkata",
      role: "Event Management & Media Coverage",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/OjjUclaD9PU?si=Jwz6IMLhihMpBSAy"
    },
    {
      title: "Amiphoria 2025 Aftermovie - Atverts Production", 
      client: "Amity University Kolkata",
      role: "VJ & Event Management",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/HdkfO95yxE8?si=XL1JfxcuwB8_W0RU"
    },
    {
      title: "Amiphoria 2025 Premier - Humza Ahmad(Self)", 
      client: "Amity University Kolkata",
      role: "VJ & Event Management",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/uNgZQHPlJ_8?si=Q4sTnIK2_yrBTWyk"
    },
    {
      title: "Amiphoria 2025 Date Reveal", 
      client: "Amity University Kolkata",
      role: "VJ & Event Management",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/4JS7QuKBfUU?si=zlimdUCHkbUThjIU"
    },
    {
      title: "Amiphoria 2025 Coming Soon", 
      client: "Amity University Kolkata",
      role: "VJ & Event Management",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/hkCSfUrEY3s?si=kfQHPd2j-OGzDxfz"
    },
    {
      title: "Freshers' 2024 Recap - Atverts Production", 
      client: "Amity University Kolkata",
      role: "VJ & Event Management",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/I5ltVxCdv9E?si=3exweP1rZCExHTlk"
    },
    {
      title: "Amiphoria 2024 Aftermovie", 
      client: "Amity University Kolkata",
      role: "Media Team",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/ObXI6r4M9vk?si=H3t-y2117r0NdVMZ"
    },
    {
      title: "Amiphoria 2024 Trailer", 
      client: "Amity University Kolkata",
      role: "Media Team",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/KRr4ifeQS1M?si=0ZfhHE6Y8s_O4Gz6"
    },
    {
      title: "Amiphoria 2024 Date Reveal", 
      client: "Amity University Kolkata",
      role: "Media Team",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/JMjfkIb8xGo?si=6YwCdE4OGm-lg0ZE"
    },
    {
      title: "Amiphoria 2024 Coming Soon", 
      client: "Amity University Kolkata",
      role: "Media Team",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/kbdD2OvRgsA?si=xL2FRf4AG1Bgb-_-"
    },
    {
      title: "Aquatrance - Summer Pool Party", 
      client: "Atverts Production",
      role: "Video Editing",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/ie2VNe-g-Ls?si=ZEDri_L5CwrKCkcV"
    },
    {
      title: "Aquatrance - Koyel Byte", 
      client: "Atverts Production",
      role: "Video Editing",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/wFBAENFB7qY?si=FHtSEpczsJajRlY5"
    },
    {
      title: "Aquatrance - Tatrix Byte", 
      client: "Atverts Production",
      role: "Video Editing",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/wras9gLRTyo?si=wuQm6Ibhck76DpGH"
    },
    {
      title: "Aquatrance - Mask Byte", 
      client: "Atverts Production",
      role: "Video Editing",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/m25hFM1CvXM?si=LuwpOo7vwkrbg6kh"
    },
    {
      title: "Festhoma 2024 - Aftermovie", 
      client: "St.Thomas' School, Kidderpore",
      role: "VJ & Event Core Team",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/0YEGnzqc1vQ?si=3-ZgSBIRaiZtQffB"
    },
    {
      title: "Festhoma 2024 - Premier", 
      client: "St.Thomas' School, Kidderpore",
      role: "VJ & Event Core Team",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/sNMPbyv_KCM?si=sOB695G9B3KHvLDy"
    },
    {
      title: "Budo Academy",
      client: "Karate Training Institute", 
      role: "Motion Graphics",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/BddNufrnoAY?si=BnXTeAqJe9DqVYfF"
    },
    {
      title: "FDA - Festival D' Augusto", 
      client: "St. Augustine's Day School",
      role: "Visual Effect",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/5cGltmSCMNM?si=U5-BWSyLOqQ-_XW6"
    },
    {
      title: "Festhoma 2024 - Trailer", 
      client: "St.Thomas' School, Kidderpore",
      role: "VJ & Event Core Team",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/uwTN64yt6sc?si=tFhyMNPH5BAmaYwV"
    },
    {
      title: "Festhoma 2024 - Teaser", 
      client: "St.Thomas' School, Kidderpore",
      role: "VJ & Event Core Team",
      image: "thumbnail.png",
      link: "https://www.youtube.com/embed/UpPhLYSnMJw?si=gHTu0g3kKTVjw5gD"
    },
  ],
  notices: [
    {
      priority: "Info",
      date: "Feb 24, 2026",
      title: "Cold Mailing Implementation",
      description: "The cold mail facility has been initiated. Attatchments allowed are: PDF, ZIP, other DOC formats. IMG is not supported due to a bug, shall be resolved later.",
      media: null,
      link: null
    },
    {
      priority: "Urgent",       // Case insensitive: "urgent", "URGENT", "Urgent" all work
      date: "Oct 26, 2025",     // The date of the notice
      title: "ID Card Photos Required",
      description: "All members must submit their passport-size photos for the new CR80 ID cards. Please ensure white background.",
      // media: "id-sample.jpg",   // Image filename in assets/notices/ (or set to null)
      link: "https://forms.gle/xFDNPpaEwSYHVgMo8" // Link to form/doc (or set to null)
    },
    {
      priority: "Info",
      date: "Sept 23, 2025",
      title: "Cold Mailing - PR",
      description: "All memebrs from PR team are required to fill out this form in case of leads requried for cold-mailing to keep a track of who you are mailing or not.",
      media: null,
      link: "https://forms.gle/EGY3YQ3mMzmnUnXY9"
    }
  ],
  vanityStats: [
    { value: "500K+", label: "Views", description: "Across aftermovies, social media campaigns, and live visuals." },
    { value: "50+", label: "Projects Completed", description: "From cinematic edits to large-scale event coverage." },
    { value: "15+", label: "Clients Served", description: "Schools, brands, production houses, and creators." },
    { value: "10+", label: "Partnerships", description: "With artists, event managers, and agencies." },
    { value: "3+", label: "Years of Experience", description: "In editing, event visuals, and creative direction." },
    { value: "15+", label: "Events Covered", description: "From college fests to professional shows." }
  ],
  teamMembers: [
    {
      name: "Humza Ahmad",
      designation: "Founder & Proprietor",
      image: "humza.jpg",
      type: "founder",
      bio: "As the driving force behind n0th1ng Studios, Humza combines creative passion with technical expertise to lead a new wave of visual storytelling in Kolkata's event scene.",
      social: {
        instagram: "https://instagram.com/itz__hu_mz.a_a",
        linkedin: "https://www.linkedin.com/in/humza-ahmad-190754274/",
        whatsapp: "https://wa.me/918240253854",
        email: "ceo.nothingstudios@gmail.com"
      }
    },
    {
      name: "Oisheek Chattopadhyay",
      designation: "Co-Founder",
      image: "oisheek.jpg", // Make sure you have this image in assets/team/
      type: "founder",
      bio: "A visionary leader and technical architect, Oisheek plays a pivotal role in shaping the studio's strategic direction and ensuring operational excellence across all major productions.",
      social: {
        instagram: "https://instagram.com/oisheek_c", // Update this
        linkedin: "https://linkedin.com/in/oisheekc/",    // Update this
        whatsapp: "https://wa.me/919330312048",
        email: "cfo.nothingstudios@gmail.com"              // Update this
      }
    },
    {
      name: "Sounak Saha",
      designation: "Director of Creative Strategy & Advisory",
      image: "sounak.jpg",
      type: "core", // Added type
      social: {
        instagram: "https://instagram.com/oisheek_c",
        whatsapp: "https://wa.me/919831485566",
        email: "sounaksaha.30dec@gmail.com"
      }
    },
    {
      name: "Jhilik Chatterjee",
      designation: "Counsel & Visionary Advisor",
      image: "jhilik.jpg",
      type: "core", // Added type
      social: {
        instagram: "https://instagram.com/_chatterjee_",
        linkedin: "https://www.linkedin.com/in/jhilik-chatterjee-853155259?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        email: "jhilikchatterjee8069@gmail.com"
      }
    },
    {
      name: "Jeya Maity",
      designation: "Head of PR & Social Media",
      image: "jeya.jpg",
      type: "core", // Added type
      social: {
        instagram: "https://instagram.com/_je.me._",
        linkedin: "https://www.linkedin.com/in/jeya-maity-208520328/",
        whatsapp: "https://wa.me/918420021986",
        email: "pr.head.nothingstudios@gmail.com"
      }
    },
    {
      name: "Khushi Mehta",
      designation: "Public Relations Executive",
      image: "khushi.jpg",
      type: "creative", // Added type
      social: {
        instagram: "https://instagram.com/khushhiiiiii.16",
        linkedin: "https://www.linkedin.com/in/khushi-mehta-963a4a323?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        whatsapp: "https://wa.me/917980844018",
        email: "khushiimehta191@gmail.com"
      }
    },
    {
      name: "Aniket Gupta",
      designation: "Event Director",
      image: "aniket.jpg",
      type: "creative", // Added type
      social: {
        instagram: "https://instagram.com/aniket_gupta9211",
        whatsapp: "https://wa.me/919088224852",
        email: "guptaaniket140@gmail.com"
      }
    },
    {
      name: "Md Ariyan Mondal",
      designation: "Multimedia Artist",
      image: "ariyan.jpg",
      type: "creative", // Added type
      social: {
        instagram: "https://instagram.com/ft.toxcee",
        linkedin: "https://www.linkedin.com/in/md-ariyan-mondal-9465a7292/",
        whatsapp: "https://wa.me/917082047405",
        email: "ariyanmondalofficial@gmail.com"
      }
    },
    {
      name: "Farhan Ahmad",
      designation: "Logistics & Multimedia",
      image: "farhan.jpg",
      type: "creative", // Added type
      social: {
        instagram: "https://instagram.com/farhanjuskys",
        linkedin: "http://linkedin.com/in/farhan-ahmad-398b6b307",
        whatsapp: "https://wa.me/919869160286",
        email: "farhanahmad101005@gmail.com"
      }
    },
    {
      name: "Rupjit Choudhury",
      designation: "Visual Content Designer",
      image: "rupjit.jpg",
      type: "creative", // Added type
      social: {
        instagram: "https://instagram.com/iamrickart",
        linkedin: "https://www.linkedin.com/in/rupjit-choudhury-55016a335?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        whatsapp: "https://wa.me/916033241277",
        email: "rcdotg@gmail.com"
      }
    },
    {
      name: "Subhamita Santra",
      designation: "Visual Content Designer",
      image: "subhamita.jpg",
      type: "creative", // Added type
      social: {
        instagram: "https://instagram.com/shuuubhomitaaa",
        linkedin: "https://www.linkedin.com/in/subhamita-santra",
        whatsapp: "https://wa.me/918335861752",
        email: "santrasubhamita@gmail.com@gmail.com"
      }
    },
  ],
  // === ASSETS & LINKS SECTION ===
  resources: [
    {
      category: "Brand Kit & Assets",
      title: "High-Res Studio Logos",
      description: "Download the exact format you need for your current project.",
      icon: "fa-solid fa-swatchbook", 
      // NEW: We use an 'actions' array to hold multiple buttons
      actions: [
        { text: "Download PNGs (ZIP)", link: "assets/brand/n0th1ng_Studios.zip", isDownload: true },
        { text: "Intro Animation", link: "assets/videos/logo_animation.mp4", isDownload: true }
      ]
    },
    {
      category: "Brand Kit & Assets",
      title: "Cold-Mailing Format",
      description: "A detailed format and notice explaining how Cold-Mailing is to be done and a demo format given.",
      icon: "fa-solid fa-file-text", 
      // NEW: We use an 'actions' array to hold multiple buttons
      actions: [
        { text: "Open Doc", link: "https://docs.google.com/document/d/1wYsE42BwGKtI4e2y8bnKvT1n2fvyOFhZSvpolIvqpWo/edit?usp=sharing", isDownload: false }
      ]
    },
    {
      category:"Documents",
      title: "Packages Notice & Chart",
      description: "This section contains a notice for Approved packages which is to be used for members only and 2 PDFs containing Cafe & Influencer Package chart which can be used for pitching and circulation.",
      icon: "fa-solid fa-file-pdf",
      actions: [
        { text: "Download Package Notice", link: "assets/brand/Packages-notice.pdf", isDownload: true },
        { text: "Download Package - Cafe", link: "assets/brand/Cafe_Package.pdf", isDownload: true},
        { text: "Download Package - Influencer", link: "assets/brand/Influencer_Package.pdf", isDownload: true}
      ]
    },
    {
      category: "Documents",
      title: "Studio Deck & FLyer - n0th1ng Studios",
      description: "Standard PDF detailing our services and workflow to send to clients. A flyer for quick overview about our Studio.",
      icon: "fa-solid fa-file-pdf",
      actions: [
        { text: "Download PDF - Deck", link: "assets/deck/deck.pdf", isDownload: true },
        {text: "Download IMG - Flyer", link: "assets/brand/Flyer_n0th1ng_Studios.png", isDownload: true}
      ]
    },
    {
      category: "Important Links",
      title: "Master Member Sheet",
      description: "Live Google Sheet for tracking the studio's member list and employee list.",
      icon: "fa-solid fa-table-list",
      actions: [
        { text: "Open Live Sheet", link: "https://docs.google.com/spreadsheets/d/1j3FVHB4cZdqdlV6X1l9kIY2R-TuRTofLR3IYQ5Sq8dg/edit?usp=sharing", isDownload: false }
      ]
    }
  ],
  studioDeckImages: [
    "deck01.jpg",
    "deck02.jpg",
    "deck03.jpg",
    "deck04.jpg"
    // Add more image filenames as needed
  ],
  testimonials: [
    {quote: "Their visuals elevated our festival to a whole new dimension.", author: "Event Manager", company: "FDA"},
    {quote: "The event was co-ordinated smoothly because of the team effort by n0th1ng Studios.", author: "Head Of Institution, ASETK", company: "AICSSYC"},
    {quote: "Seamless collaboration and stunning results every time.", author: "Producer", company: "Festhoma"},
    {quote: "Audiences were mesmerized by the live VFX.", author: "Technical Director", company: "Budo Academy"}
  ],
  partners: [
    {
      name: "Fractal Studios",
      logo: "Fractal.png",
      type: "3D Printing Partner"
    }
  ],
  contact: {
    phone: "8240253854",
    email: "humza.ahmad050504@gmail.com",
    location: "Kolkata, India",
    instagram: "https://instagram.com/n0th1ng.studios",
    youtube: "https://youtube.com/playlist?list=XYZ"
  }
};

// Security Configuration
const memberConfig = {
  // We DO NOT store the password here.
  filePrefix: "n0th1ng-secure-", 
  sessionKey: "n0th1ng_auth_token"
};

document.addEventListener('DOMContentLoaded', () => {
  // Set the worker path for PDF.js once, as soon as the library is available.
  if (window.pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.10.377/pdf.worker.min.js';
  }

  // Scripts that run only ONCE, when the site first loads
  setupMobileMenu(); // This now sets up a persistent listener

  // Initialize Swup for page transitions
  const swup = new Swup();

  // Run scripts on the very first page load
  initPageScripts(document.body);
  setupNavigation();

  // Tell Swup to re-run scripts correctly AFTER every page change
  swup.hooks.on('page:view', (visit) => {
    initPageScripts(visit.container);
    setupNavigation();
  });
});

// Main function to initialize scripts based on the current page content
function initPageScripts(container = document) {
  console.log('Initializing scripts for the current page...');

  // --- Homepage-Specific Scripts ---
  if (container.querySelector('#statsGrid')) {
    populateVanityStats();
    setupStatInteractions();
  }
  if (container.querySelector('#testimonialsCarousel')) {
    populateTestimonials();
  }
  if (container.querySelector('.hero__video-bg')) {
    setupHeroVideoFreeze();
    addTypingEffect();
    setupHeroShowreelButton();
  }

  // --- About Page-Specific Scripts ---
  if (container.querySelector('#servicesAccordion')) {
    populateServicesAccordion();
    setupAccordion();
  }
  if (container.querySelector('#about-tagline')) {
     animateTagline('about-tagline', 'You Imagine, We Render...');
  }

  // --- Portfolio Page-Specific Scripts ---
  if (container.querySelector('#portfolioScroll')) {
    populatePortfolio();
    setupPortfolioModal();
    setupPortfolioVideoLinks();
  }

  // --- Team Page-Specific Scripts ---
  if (container.querySelector('#founder-showcase')) {
    populateTeamGrid();
  }

  // --- Services Page-Specific Script ---
  if (container.querySelector('.interactive-services-container')) {
    initializeInteractiveServices();
    populatePartners();
    setupDeckModal();
  }

  // --- Member Security Logic ---
  if (container.querySelector('#memberLoginForm')) {
    setupMemberLogin();
  }
  if (container.querySelector('#secureDashboard')) {
    checkMemberAuth();
    setupLogout();
    setupMailClient();
    populateNotices();
    populateResources();

    const dateDisplay = document.querySelector('.date-display');
    if(dateDisplay) {
        dateDisplay.textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' });
    }
  }
  
  // --- Contact Page-Specific Script ---
  if (container.querySelector('#contactForm')) {
    setupContactForm();
  }

  // --- Scripts Safe to Run on Every Page ---
  setupScrollAnimations();
  setupModalCloseEvents();
}

function setupDeckModal() {
  const deckModal = document.getElementById('deckModal');
  if (!deckModal) return;

  const openBtn = document.getElementById('openDeckBtn');
  const closeBtn = deckModal.querySelector('.modal-close-btn');
  const deckImage = document.getElementById('deck-image');
  const pageNumSpan = document.getElementById('deck-page-num');
  const pageCountSpan = document.getElementById('deck-page-count');

  // --- Bottom Controls ---
  const prevBtnBottom = document.getElementById('deck-prev');
  const nextBtnBottom = document.getElementById('deck-next');

  // --- NEW: On-Screen Arrow Controls ---
  const prevBtnArrow = document.getElementById('deck-arrow-prev');
  const nextBtnArrow = document.getElementById('deck-arrow-next');

  const images = appData.studioDeckImages || [];
  let currentIndex = 0;

  if (images.length === 0) {
    if(openBtn) openBtn.style.display = 'none';
    return;
  }

  function showPage(index) {
    if (index < 0 || index >= images.length) return;
    currentIndex = index;
    deckImage.src = `assets/deck/${images[currentIndex]}`;
    pageNumSpan.textContent = currentIndex + 1;
    pageCountSpan.textContent = images.length;

    // --- Dynamic button visibility ---
    const isFirstPage = currentIndex === 0;
    const isLastPage = currentIndex === images.length - 1;

    prevBtnBottom.disabled = isFirstPage;
    nextBtnBottom.disabled = isLastPage;

    isFirstPage ? prevBtnArrow.classList.add('hidden') : prevBtnArrow.classList.remove('hidden');
    isLastPage ? nextBtnArrow.classList.add('hidden') : nextBtnArrow.classList.remove('hidden');
  }

  // --- NEW: Keyboard navigation handler ---
  function handleKeyDown(event) {
    if (event.key === 'ArrowLeft') {
      showPage(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      showPage(currentIndex + 1);
    } else if (event.key === 'Escape') {
      closeModal();
    }
  }

  const openModal = () => {
    deckModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown); // Add listener
    showPage(0);
  };

  const closeModal = () => {
    deckModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    document.removeEventListener('keydown', handleKeyDown); // Remove listener
  };

  // Event Listeners
  if (openBtn) openBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  deckModal.addEventListener('click', e => e.target === deckModal && closeModal());
  
  // Both sets of buttons control the same function
  prevBtnBottom.addEventListener('click', () => showPage(currentIndex - 1));
  nextBtnBottom.addEventListener('click', () => showPage(currentIndex + 1));
  prevBtnArrow.addEventListener('click', () => showPage(currentIndex - 1));
  nextBtnArrow.addEventListener('click', () => showPage(currentIndex + 1));
}

// All your other functions (populatePortfolio, initializeInteractiveServices, etc.) remain the same...
// ...
function initializeInteractiveServices() {
  const container = document.querySelector('.interactive-services-container');
  if (!container || !appData.services) return;

  const viewport = container.querySelector('.service-viewport');
  const nav = container.querySelector('.service-nav .container');

  // 1. Generate the HTML from appData
  let panelsHTML = '';
  let navItemsHTML = '';

  appData.services.forEach((service, index) => {
    const isActive = index === 0 ? 'is-active' : '';

    // Create the content panel for the viewport
    panelsHTML += `
      <div class="service-content-panel ${isActive}" id="panel-${service.id}">
        <video class="service-content-panel__video" src="assets/videos/${service.video}" autoplay loop muted playsinline></video>
        <div class="service-content-panel__content">
          <h2 class="service-content-panel__title">${service.title}</h2>
          <p class="service-content-panel__desc">${service.description}</p>
          <a href="contact.html" class="btn btn--primary">Get a Quote</a>
        </div>
      </div>
    `;

    // Create the navigation item
    navItemsHTML += `
      <div class="service-nav-item ${isActive}" data-panel="panel-${service.id}">
        <span class="service-nav-item__number">0${index + 1}</span>
        <h3 class="service-nav-item__title">${service.title}</h3>
      </div>
    `;
  });

  // 2. Inject the generated HTML into the page
  viewport.innerHTML = panelsHTML;
  nav.innerHTML = navItemsHTML;

  // 3. Set up the click event listeners on the new elements
  const navItems = nav.querySelectorAll('.service-nav-item');
  const contentPanels = viewport.querySelectorAll('.service-content-panel');

  navItems.forEach(navItem => {
    navItem.addEventListener('click', () => {
      if (navItem.classList.contains('is-active')) return;

      const targetPanelId = navItem.dataset.panel;
      const targetPanel = document.getElementById(targetPanelId);

      navItems.forEach(item => item.classList.remove('is-active'));
      contentPanels.forEach(panel => panel.classList.remove('is-active'));
      
      navItem.classList.add('is-active');
      if (targetPanel) {
        targetPanel.classList.add('is-active');
      }
    });
  });
}


// ===================================================================
// ALL OTHER HELPER FUNCTIONS
// ===================================================================

function populatePortfolio() {
  const portfolioContainer = document.getElementById('portfolioScroll');
  if (!portfolioContainer) return;

  const projectsByClient = appData.portfolio.reduce((acc, project) => {
    if (!acc[project.client]) {
      acc[project.client] = { roles: new Set(), projects: [] };
    }
    acc[project.client].projects.push(project);
    acc[project.client].roles.add(project.role);
    return acc;
  }, {});

  const portfolioHTML = Object.keys(projectsByClient).map(clientName => {
    const clientData = projectsByClient[clientName];
    const rolesSummary = Array.from(clientData.roles).join(', ');
    const projectCount = clientData.projects.length;
    
    // The 'style' attribute has been removed from the div below
    return `
      <div class="institution-card" data-client="${clientName}">
        <div class="institution-card__content">
          <h3 class="institution-card__title">${clientName}</h3>
          <p class="institution-card__roles">${rolesSummary}</p>
          <span class="institution-card__count">${projectCount} ${projectCount > 1 ? 'Projects' : 'Project'}</span>
        </div>
      </div>
    `;
  }).join('');

  portfolioContainer.innerHTML = portfolioHTML;
}

function populateVanityStats() {
  const statsGrid = document.getElementById('statsGrid');
  if (!statsGrid || !appData.vanityStats) return;

  const statsHTML = appData.vanityStats.map(stat => `
    <div class="stat-item">
      <div class="stat-item__content">
        <div class="stat-item__value">${stat.value}</div>
        <p class="stat-item__label">${stat.label}</p>
        <p class="stat-item__desc">${stat.description}</p>
      </div>
    </div>
  `).join('');

  statsGrid.innerHTML = statsHTML;
}

function populateServicesAccordion() {
  const accordionContainer = document.getElementById('servicesAccordion');
  if (!accordionContainer || !appData.aboutServices) return;

  const accordionHTML = appData.aboutServices.map(service => `
    <div class="accordion-item reveal">
      <button class="accordion-header">
        <span>${service.title}</span>
        <i class="fas fa-chevron-down"></i>
      </button>
      <div class="accordion-content">
        <p>${service.description}</p>
      </div>
    </div>
  `).join('');
  
  accordionContainer.innerHTML = accordionHTML;
}
function populatePartners() {
  const partnersContainer = document.getElementById('partnersGrid');
  if (!partnersContainer || !appData.partners) return;

  const partnersHTML = appData.partners.map((partner, index) => {
    const animationDelay = index * 1.5; // Stagger the shine animation
    return `
      <div class="partner-card">
        <div class="partner-card__logo-wrapper" style="--animation-delay: ${animationDelay}s;">
          <img src="assets/partners/${partner.logo}" alt="${partner.name} Logo">
        </div>
        <h3 class="partner-card__type">${partner.type}</h3>
        <p class="partner-card__name">${partner.name}</p>
      </div>
    `;
  }).join('');

  partnersContainer.innerHTML = partnersHTML;
}
function setupAccordion() {
  const accordionContainer = document.getElementById('servicesAccordion');
  if (!accordionContainer) return;

  accordionContainer.addEventListener('click', function(e) {
    const header = e.target.closest('.accordion-header');
    if (!header) return;

    const item = header.parentElement;
    if (item.classList.contains('is-open')) {
      item.classList.remove('is-open');
    } else {
      accordionContainer.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('is-open'));
      item.classList.add('is-open');
    }
  });
}

function setupStatInteractions() {
  const statItems = document.querySelectorAll('.stat-item');
  statItems.forEach(item => {
    item.addEventListener('click', function() {
      if (this.classList.contains('is-active')) {
        this.classList.remove('is-active');
      } else {
        statItems.forEach(i => i.classList.remove('is-active'));
        this.classList.add('is-active');
      }
    });
  });
}

function setupPortfolioModal() {
  const portfolioContainer = document.getElementById('portfolioScroll');
  const modal = document.getElementById('portfolioModal');
  const modalContent = document.getElementById('modalProjectsGrid');
  const modalTitle = document.getElementById('modalClientName');
  
  if (!portfolioContainer || !modal) return;

  const projectsByClient = appData.portfolio.reduce((acc, project) => {
    if (!acc[project.client]) acc[project.client] = [];
    acc[project.client].push(project);
    return acc;
  }, {});

  portfolioContainer.addEventListener('click', function(e) {
    const card = e.target.closest('.institution-card');
    if (!card) return;

    const clientName = card.dataset.client;
    const projects = projectsByClient[clientName];

    modalTitle.textContent = clientName;
    modalContent.innerHTML = projects.map(item => `
      <a href="${item.link}" class="portfolio-item-modal" data-video-url="${item.link}">
        <div class="portfolio-item__media">
          <img src="assets/portfolio/${item.image}" alt="${item.title}" class="portfolio-image"/>
        </div>
        <div class="portfolio-item__content">
          <h3 class="portfolio-item__title">${item.title}</h3>
          <p class="portfolio-item__meta">${item.role}</p>
        </div>
      </a>
    `).join('');
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  });
}

function setupHeroVideoFreeze() {
  const heroVideo = document.querySelector('.hero__video-bg');
  if (!heroVideo) return;

  heroVideo.addEventListener('timeupdate', function() {
    if (this.currentTime >= this.duration - 0.3) {
      this.pause();
    }
  });
}

function populateTestimonials() {
  if (!document.getElementById('portfolioScroll')) return;
  const testimonialsCarousel = document.getElementById('testimonialsCarousel');
  if (!testimonialsCarousel) return;

  testimonialsCarousel.innerHTML = appData.testimonials.map(testimonial => `
    <div class="testimonial-card">
      <p class="testimonial-quote">${testimonial.quote}</p>
      <div class="testimonial-author">${testimonial.author}</div>
      <div class="testimonial-company">${testimonial.company}</div>
    </div>
  `).join('');
}

function setupNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href').split('/').pop() || 'index.html';
    link.classList.remove('active');
    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });
}

function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

function addTypingEffect() {
  const tagline = document.querySelector('.hero__tagline');
  if (!tagline) return;
  
  const text = tagline.textContent;
  tagline.textContent = '';
  tagline.style.opacity = '1';
  
  let i = 0;
  const typeWriter = () => {
    if (i < text.length) {
      tagline.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 80);
    }
  };
  
  setTimeout(typeWriter, 1500);
}

function animateTagline(elementId, text) {
  const taglineElement = document.getElementById(elementId);
  if (!taglineElement) return;

  let i = 0;
  taglineElement.textContent = '';

  const typeWriter = () => {
    if (i < text.length) {
      taglineElement.textContent += text.charAt(i++);
      setTimeout(typeWriter, 80);
    }
  };
  
  new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(typeWriter, 500);
        obs.unobserve(taglineElement);
      }
    });
  }, { threshold: 0.8 }).observe(taglineElement);
}

function setupMobileMenu() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mainNav = document.getElementById('main-nav');
  const closeBtn = document.getElementById('close-btn');

  if (hamburgerBtn && mainNav && closeBtn) {
    hamburgerBtn.addEventListener('click', () => mainNav.classList.add('is-open'));
    closeBtn.addEventListener('click', () => mainNav.classList.remove('is-open'));
    mainNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => mainNav.classList.remove('is-open'));
    });
  }
}

function openVideoModal(url) {
  const videoModal = document.getElementById('videoModal');
  const videoPlayerContainer = document.getElementById('videoPlayerContainer');
  if (!videoModal || !videoPlayerContainer) return;

  videoPlayerContainer.innerHTML = `<iframe src="${url}?autoplay=1&rel=0" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
  videoModal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
  const videoModal = document.getElementById('videoModal');
  const videoPlayerContainer = document.getElementById('videoPlayerContainer');
  if (!videoModal || !videoPlayerContainer) return;

  videoModal.classList.add('hidden');
  videoPlayerContainer.innerHTML = '';
  document.body.style.overflow = 'auto';
}

function setupModalCloseEvents() {
    const videoModal = document.getElementById('videoModal');
    const portfolioModal = document.getElementById('portfolioModal');

    if (videoModal) {
      const closeBtn = videoModal.querySelector('.modal-close-btn');
      if(closeBtn) closeBtn.addEventListener('click', closeVideoModal);
      videoModal.addEventListener('click', (e) => e.target === videoModal && closeVideoModal());
    }

    if (portfolioModal) {
      const closeBtn = portfolioModal.querySelector('.modal-close-btn');
      const closeModal = () => {
        portfolioModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
      };
      if(closeBtn) closeBtn.addEventListener('click', closeModal);
      portfolioModal.addEventListener('click', (e) => e.target === portfolioModal && closeModal());
    }
}

function setupPortfolioVideoLinks() {
  // Use event delegation on the document for dynamically added content
  document.body.addEventListener('click', function(e) {
    const projectLink = e.target.closest('.portfolio-item-modal');
    if (projectLink && projectLink.dataset.videoUrl) {
      e.preventDefault();
      openVideoModal(projectLink.dataset.videoUrl);
    }
  });
}

function setupHeroShowreelButton() {
  const showreelBtn = document.getElementById('heroShowreelBtn');
  if (!showreelBtn) return;

  showreelBtn.addEventListener('click', function(e) {
    e.preventDefault();
    const videoUrl = this.getAttribute('href');
    openVideoModal(videoUrl);
  });
}

function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', async function(event) {
        event.preventDefault();
        const form = event.target;
        const data = new FormData(form);
        const status = document.getElementById('formStatus');

        status.textContent = "Sending...";
        status.className = 'status status--info';
        status.classList.remove('hidden');

        try {
            const response = await fetch(form.action, {
                method: form.method,
                body: data,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                status.textContent = "Submitted Successfully!";
                status.className = 'status status--success';
                form.reset();
            } else {
                status.textContent = "Oops! There was a problem submitting your form.";
                status.className = 'status status--error';
            }
        } catch (error) {
            console.error('Form submission error:', error);
            status.textContent = "Error: Could not connect to the server.";
            status.className = 'status status--error';
        }

        setTimeout(() => status.classList.add('hidden'), 6000);
    });
}
// ===================================
//  DYNAMIC PARTICLE BACKGROUND SCRIPT
// ===================================
document.addEventListener('DOMContentLoaded', (event) => {
  if (window.tsParticles) {
    tsParticles.load({
      id: "particles-js",
      options: {
        background: {
          color: {
            value: "transparent", // The CSS will handle the black background
          },
        },
        fpsLimit: 60,
        interactivity: {
          events: {
            onHover: {
              enable: false, // Turn off interactivity for a pure background effect
            },
            onClick: {
              enable: false,
            },
          },
        },
        particles: {
          number: {
            value: 100, // Increase for more "grain", decrease for subtlety
            density: {
              enable: true,
            },
          },
          color: {
            value: "#d4af37", // Your brand's gold color
          },
          shape: {
            type: "circle",
          },
          opacity: {
            value: { min: 0.1, max: 0.4 }, // Creates a shimmering, grainy effect
          },
          size: {
            value: { min: 1, max: 2 }, // Very small particles for a grain-like texture
          },
          links: {
            enable: false, // No lines connecting particles
          },
          move: {
            enable: true,
          speed: 0.4, // A consistent, slow speed for the drift
          direction: "top-right", // The entire field moves in one direction
          random: false,
          straight: true, // Particles move in straight lines
          outModes: {
          default: "out", // They will disappear off the screen and new ones will enter
          },
            attract: {
              enable: false,
            },
             // This adds a gentle "wavy" or "drifting" motion
            wobble: {
                enable: true,
                distance: 10,
                speed: 1
            }
          },
        },
        detectRetina: true,
      },
    });
  }
});
// REPLACE the entire old populateTeamGrid function with this new one.
function populateTeamGrid() {
    const founderShowcase = document.getElementById('founder-showcase');
    const coreTeamGrid = document.getElementById('core-team-grid');
    const teamGrid = document.getElementById('team-grid');

    if (!founderShowcase || !coreTeamGrid || !teamGrid || !appData.teamMembers || appData.teamMembers.length === 0) return;

    // --- Data Filtering ---
    // 1. Find ALL founders now (filter instead of find)
    const founders = appData.teamMembers.filter(m => m.type === 'founder');
    
    // 2. Filter Core Team
    const coreDesignations = ["director of creative strategy & advisory", "counsel & visionary advisor", "head of pr & social media"];
    const coreTeam = appData.teamMembers.filter(m => coreDesignations.includes(m.designation.toLowerCase()));
    
    // 3. Filter Main Team (everyone else)
    const assignedNames = [...founders.map(m => m.name), ...coreTeam.map(m => m.name)];
    const mainTeam = appData.teamMembers.filter(m => !assignedNames.includes(m.name));

    // --- Helper to create social links ---
    const createSocialLinks = (social) => {
        let links = '';
        if (social.instagram) links += `<a href="${social.instagram}" target="_blank" rel="noopener" aria-label="Instagram"><i class="fab fa-instagram"></i></a>`;
        if (social.linkedin) links += `<a href="${social.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fab fa-linkedin"></i></a>`;
        if (social.whatsapp) links += `<a href="${social.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>`;
        if (social.email) links += `<a href="mailto:${social.email}" aria-label="Email"><i class="fas fa-envelope"></i></a>`;
        return links;
    };

    // --- 1. Render Founder Cards (Looping through all founders) ---
    if (founders.length > 0) {
        const foundersHTML = founders.map(founder => `
            <div class="founder-card--new reveal">
                <div class="founder-card--new__image-wrapper">
                    <img src="assets/team/${founder.image}" alt="${founder.name}" class="founder-card--new__image">
                </div>
                <div class="founder-card--new__content">
                    <h2 class="founder-card--new__name">${founder.name}</h2>
                    <p class="founder-card--new__designation">${founder.designation}</p>
                    <p class="founder-card--new__bio">${founder.bio || "Leading the vision at n0th1ng Studios."}</p>
                    <div class="founder-card--new__socials">${createSocialLinks(founder.social || {})}</div>
                </div>
            </div>
        `).join('');

        founderShowcase.innerHTML = `
            <div class="container">
                <div class="founders-grid-wrapper">
                    ${foundersHTML}
                </div>
            </div>`;
    }

    // --- 2. Render Core Team Cards ---
    const createCoreTeamCard = (member) => `
        <div class="core-card--new reveal">
            <div class="core-card--new__image-wrapper">
                <img src="assets/team/${member.image}" alt="${member.name}" class="core-card--new__image"/>
            </div>
            <h3 class="core-card--new__name">${member.name}</h3>
            <p class="core-card--new__designation">${member.designation}</p>
            <div class="core-card--new__socials">${createSocialLinks(member.social)}</div>
        </div>
    `;
    coreTeamGrid.innerHTML = coreTeam.map(createCoreTeamCard).join('');

    // --- 3. Render Main Team Cards ---
    const createTeamCard = (member) => `
        <div class="member-card--new reveal">
            <div class="member-card--new__image-wrapper">
                <img src="assets/team/${member.image}" alt="${member.name}" class="member-card--new__image">
            </div>
            <div class="member-card--new__overlay">
                <h3 class="member-card--new__name">${member.name}</h3>
                <p class="member-card--new__designation">${member.designation}</p>
                <div class="member-card--new__socials">${createSocialLinks(member.social)}</div>
            </div>
        </div>`;
    teamGrid.innerHTML = mainTeam.map(createTeamCard).join('');
}

// ===================================================================
// SECURE MEMBER LOGIN (The Invisible Door)
// ===================================================================

// 1. Helper: Generates a SHA-256 Hash from text
async function generateHash(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  // Convert to hex string and take first 16 characters
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('').substring(0, 16);
}

// 2. Login Logic
// 2. Login Logic (FIXED: No Auto-Redirect Loop)
function setupMemberLogin() {
  const form = document.getElementById('memberLoginForm');
  const input = document.getElementById('accessPin');
  const message = document.getElementById('loginMessage');

  if (!form) return;

  // FIX: Clear any existing session immediately when on the login page.
  // This ensures that if the dashboard kicks you out, you don't instantly bounce back in.
  sessionStorage.removeItem(memberConfig.sessionKey);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const enteredPin = input.value.trim();

    if (!enteredPin) return;

    message.textContent = "Verifying...";
    message.className = 'status status--info mb-8 text-center';
    message.classList.remove('hidden');

    try {
      // Calculate hash of entered PIN
      const hash = await generateHash(enteredPin);
      const targetFile = `${memberConfig.filePrefix}${hash}.html`;

      // Check if file exists by trying to fetch the header
      const response = await fetch(targetFile, { method: 'HEAD' });
      
      if (response.ok) {
        // Success: File exists, so PIN is correct
        sessionStorage.setItem(memberConfig.sessionKey, hash);
        message.textContent = "Access Granted.";
        message.className = 'status status--success mb-8 text-center';
        
        setTimeout(() => {
          window.location.href = targetFile;
        }, 500);
      } else {
        throw new Error('File not found');
      }
    } catch (error) {
      // Failure
      console.error(error);
      message.textContent = "Invalid Password.";
      message.className = 'status status--error mb-8 text-center';
      input.value = '';
      input.style.animation = "shake 0.5s";
      setTimeout(() => input.style.animation = "", 500);
    }
  });
}

// 3. Security Check (Runs on Dashboard)
// REPLACE your existing checkMemberAuth function with this:
function checkMemberAuth() {
  const storedHash = sessionStorage.getItem(memberConfig.sessionKey);
  
  // Get filename and handle URL encoding (e.g., %20 spaces)
  let currentFile = window.location.pathname.split('/').pop();
  currentFile = decodeURIComponent(currentFile);

  const expectedFile = `${memberConfig.filePrefix}${storedHash}.html`;

  // If no hash stored, OR the file they are on doesn't match the hash...
  if (!storedHash || currentFile !== expectedFile) {
    // Kick them out to the login page
    window.location.href = 'member-login.html';
  }
}

// 4. Logout Logic
// 4. Logout Logic (Updated for Auto-Logout)
function setupLogout() {
  // 1. Handle the specific Logout button (if present)
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      sessionStorage.removeItem(memberConfig.sessionKey);
      window.location.href = 'member-login.html';
    });
  }

  // 2. Auto-Logout on ANY navigation
  // This finds every single link on the page (Logo, Footer, Instagram, etc.)
  const allLinks = document.querySelectorAll('a');
  
  allLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Immediate destruction of the session key before following the link
      sessionStorage.removeItem(memberConfig.sessionKey);
    });
  });
}

// ===================================================================
// DASHBOARD & MAIL CLIENT LOGIC
// ===================================================================

// 1. Tab Switching Function
function switchDashTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.dash-tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.dash-nav-btn').forEach(el => el.classList.remove('active'));

    // Show selected tab
    document.getElementById(`tab-${tabName}`).classList.add('active');
    
    // Highlight button (Need to find the specific button based on click context, 
    // or just assume order. For simplicity, we search by onclick attribute text)
    const btns = document.querySelectorAll('.dash-nav-btn');
    btns.forEach(btn => {
        if(btn.getAttribute('onclick').includes(tabName)) {
            btn.classList.add('active');
        }
    });
}

// 2. Toggle CC/BCC Fields
function toggleCcBcc() {
    const fields = document.getElementById('cc-bcc-fields');
    fields.classList.toggle('hidden');
}

// 3. Handle File Attachments
// ===================================================================
// MAIL CLIENT LOGIC (MERGED & PROFESSIONAL)
// ===================================================================

// 1. Rich Text Formatting Helper (Required for Toolbar)
function formatDoc(cmd, value = null) {
    if (value) {
        document.execCommand(cmd, false, value);
    } else {
        document.execCommand(cmd);
    }
    document.getElementById('mail-editor').focus();
}

// 2. Add Link Helper
function addLink() {
    const url = prompt('Enter the URL:', 'https://');
    if (url) {
        formatDoc('createLink', url);
    }
}

// 3. Main Setup Function
// ===================================================================
// MAIL CLIENT LOGIC (LIVE WORKSPACE INTEGRATION)
// ===================================================================

// PASTE YOUR GOOGLE SCRIPT URL HERE
const GOOGLE_MAIL_ENDPOINT = "https://script.google.com/macros/s/AKfycbxIZsMdoxEBsbWbiJkMaTgktlr9pDEi5KbDHge58sjUuHDCzaOTHHMXAV-1DTYFRdQqFA/exec";

function formatDoc(cmd, value = null) {
    if (value) document.execCommand(cmd, false, value);
    else document.execCommand(cmd);
    document.getElementById('mail-editor').focus();
}

function addLink() {
    const url = prompt('Enter the URL:', 'https://');
    if (url) formatDoc('createLink', url);
}

function setupMailClient() {
    const fileInput = document.getElementById('file-upload'); 
    const imageInput = document.getElementById('image-insert-input'); 
    const previewArea = document.getElementById('attachment-preview-area');
    const mailForm = document.getElementById('coldMailForm');
    const editor = document.getElementById('mail-editor'); 

    if (!mailForm) return;

    // Array to hold the actual file data before sending
    let pendingAttachments = [];

    // A. Handle Paperclip Attachments (Files at bottom)
    if (fileInput) {
        fileInput.addEventListener('change', function(e) {
            const files = Array.from(e.target.files);
            
            files.forEach(file => {
                const fileId = Math.random().toString(36).substring(7); // Unique ID for removal
                
                // Read the file as Base64 data so it can be sent over HTTP
                const reader = new FileReader();
                reader.onload = function(event) {
                    pendingAttachments.push({
                        id: fileId,
                        name: file.name,
                        mimeType: file.type || 'application/octet-stream',
                        base64: event.target.result.split(',')[1] // Strip the metadata prefix
                    });

                    // Create UI Chip
                    const chip = document.createElement('div');
                    chip.className = 'file-chip';
                    chip.dataset.id = fileId;
                    
                    let icon = 'fa-file';
                    if (file.type.includes('image')) icon = 'fa-file-image';
                    if (file.type.includes('pdf')) icon = 'fa-file-pdf';
                    if (file.type.includes('video')) icon = 'fa-file-video';
                    if (file.type.includes('zip') || file.type.includes('compressed')) icon = 'fa-file-zipper';
                    
                    chip.innerHTML = `
                        <i class="fa-regular ${icon}"></i> 
                        ${file.name} 
                        <span style="opacity:0.6; font-size:0.7em;">(${(file.size/1024).toFixed(1)}KB)</span>
                        <i class="fa-solid fa-xmark remove-file"></i>
                    `;
                    
                    // Removal logic
                    chip.querySelector('.remove-file').addEventListener('click', () => {
                        chip.remove();
                        pendingAttachments = pendingAttachments.filter(a => a.id !== fileId);
                    });

                    previewArea.appendChild(chip);
                };
                reader.readAsDataURL(file);
            });
            fileInput.value = ''; 
        });
    }

    // B. Handle Inline Image Insertion
    if (imageInput) {
        imageInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const imgHtml = `<img src="${e.target.result}" style="max-width:100%; border-radius: 4px; margin: 10px 0; border: 1px solid #333;">`;
                    formatDoc('insertHTML', imgHtml);
                };
                reader.readAsDataURL(file);
            }
            imageInput.value = '';
        });
    }

    // C. Live Send Logic
    mailForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const btn = mailForm.querySelector('.send-btn');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = 'Dispatching... <i class="fa-solid fa-spinner fa-spin"></i>';
        btn.style.opacity = '0.7';
        btn.disabled = true;

        // Build the payload
        const htmlContent = editor ? editor.innerHTML : ""; 
        const mailData = {
            to: mailForm.querySelector('input[name="to_email"]').value,
            cc: mailForm.querySelector('input[name="cc_email"]')?.value || "",
            bcc: mailForm.querySelector('input[name="bcc_email"]')?.value || "",
            subject: mailForm.querySelector('input[name="subject"]').value,
            body: htmlContent, 
            files: pendingAttachments 
        };

        try {
            // Send to Google Apps Script
            const response = await fetch(GOOGLE_MAIL_ENDPOINT, {
                method: "POST",
                // Sending as plain text bypasses strict CORS blocks on static sites
                headers: { "Content-Type": "text/plain;charset=utf-8" }, 
                body: JSON.stringify(mailData)
            });

            const result = await response.json();

            if (result.status === "success") {
                btn.innerHTML = 'Sent <i class="fa-solid fa-check"></i>';
                btn.style.backgroundColor = '#27c93f'; 
                
                setTimeout(() => {
                    mailForm.reset();
                    if(editor) editor.innerHTML = ''; 
                    previewArea.innerHTML = '';
                    pendingAttachments = []; // Clear attachments array
                    
                    btn.innerHTML = originalText;
                    btn.style.backgroundColor = ''; 
                    btn.style.opacity = '1';
                    btn.disabled = false;
                }, 2000);
            } else {
                throw new Error(result.message);
            }
        } catch (error) {
            console.error("Mail Error:", error);
            btn.innerHTML = 'Failed <i class="fa-solid fa-triangle-exclamation"></i>';
            btn.style.backgroundColor = 'var(--color-error)';
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.backgroundColor = ''; 
                btn.style.opacity = '1';
                btn.disabled = false;
            }, 3000);
            alert("Failed to send email. Check console for details.");
        }
    });
}

function clearMailForm() {
    if(confirm("Discard this draft?")) {
        document.getElementById('coldMailForm').reset();
        document.getElementById('mail-editor').innerHTML = '';
        document.getElementById('attachment-preview-area').innerHTML = '';
        // Note: In a full app you'd want to empty the pendingAttachments array here too.
    }
}

function clearMailForm() {
    if(confirm("Discard this draft?")) {
        document.getElementById('coldMailForm').reset();
        document.getElementById('attachment-preview-area').innerHTML = '';
    }
}

// ===================================================================
// NOTICE BOARD LOGIC
// ===================================================================

function populateNotices() {
    const noticeBoard = document.querySelector('.notice-board');
    if (!noticeBoard || !appData.notices) return;

    // Clear any hardcoded HTML first
    noticeBoard.innerHTML = '';

    appData.notices.forEach(notice => {
        // 1. Handle Priority (Case Insensitive)
        // Convert to lowercase for checking, but Title Case for display
        const pLower = notice.priority.toLowerCase();
        const isUrgent = pLower === 'urgent';
        const badgeClass = isUrgent ? 'urgent' : 'info'; 
        const displayPriority = notice.priority.toUpperCase();

        // 2. Handle Media (Image)
        let mediaHTML = '';
        if (notice.media) {
            mediaHTML = `
                <div class="notice-media" style="margin-top: 12px; margin-bottom: 12px;">
                    <img src="assets/notices/${notice.media}" alt="Notice Attachment" style="max-width: 100%; border-radius: 6px; border: 1px solid rgba(255,255,255,0.1);">
                </div>
            `;
        }

        // 3. Handle Link (Button)
        let linkHTML = '';
        if (notice.link) {
            linkHTML = `
                <div style="margin-top: 12px;">
                    <a href="${notice.link}" target="_blank" class="notice-link-btn">
                        <i class="fa-solid fa-link"></i> Open Link
                    </a>
                </div>
            `;
        }

        // 4. Build the Card
        const noticeHTML = `
            <div class="notice-card reveal">
                <div class="notice-header">
                    <span class="notice-tag ${badgeClass}">${displayPriority}</span>
                    <span class="notice-date">${notice.date}</span>
                </div>
                <h3 class="notice-title">${notice.title}</h3>
                <p class="notice-desc">${notice.description}</p>
                ${mediaHTML}
                ${linkHTML}
            </div>
        `;

        noticeBoard.innerHTML += noticeHTML;
    });
}
function populateResources() {
    const resourcesTab = document.getElementById('tab-resources');
    if (!resourcesTab || !appData.resources) return;

    // 1. Group the resources by category
    const groupedResources = appData.resources.reduce((acc, resource) => {
        if (!acc[resource.category]) acc[resource.category] = [];
        acc[resource.category].push(resource);
        return acc;
    }, {});

    // 2. Start building the HTML
    let html = '<h2 class="dash-section-title">Studio Assets & Links</h2>';

    // 3. Loop through categories
    for (const category in groupedResources) {
        html += `
            <div class="resource-category">
                <h3 class="resource-category-title">${category}</h3>
                <div class="resource-grid">
        `;
        
        groupedResources[category].forEach(item => {
            
            // Build the buttons for this specific card
            let buttonsHTML = '<div class="resource-actions">';
            
            // Loop through the actions array you defined in appData
            if (item.actions) {
                item.actions.forEach(action => {
                    const downloadAttr = action.isDownload ? 'download' : 'target="_blank" rel="noopener"';
                    const actionIcon = action.isDownload ? '<i class="fa-solid fa-download"></i>' : '<i class="fa-solid fa-arrow-up-right-from-square"></i>';

                    buttonsHTML += `
                        <a href="${action.link}" ${downloadAttr} class="resource-btn">
                            <span>${action.text}</span> ${actionIcon}
                        </a>
                    `;
                });
            }
            buttonsHTML += '</div>';

            // Build the card
            html += `
                <div class="resource-card reveal">
                    <div class="resource-icon"><i class="${item.icon}"></i></div>
                    <div class="resource-info">
                        <h4>${item.title}</h4>
                        <p>${item.description}</p>
                    </div>
                    ${buttonsHTML}
                </div>
            `;
        });

        html += `</div></div>`; 
    }

    resourcesTab.innerHTML = html;
}
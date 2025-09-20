const posts = [
  { 
    title: "Latest Tech Trends", 
    category: "Tech", 
    date: "2025-09-01", 
    desc: "Exploring the future of AI, blockchain, and cloud computing.", 
    img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?crop=entropy&cs=tinysrgb&fit=crop&w=400&h=250"
  },
  { 
    title: "Best Programming Languages", 
    category: "Tech", 
    date: "2025-08-15", 
    desc: "Which programming languages are dominating in 2025?", 
    img: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?crop=entropy&cs=tinysrgb&fit=crop&w=400&h=250"
  },
  { 
    title: "The Future of Web Development", 
    category: "Tech", 
    date: "2025-08-01", 
    desc: "Where is frontend and backend development heading?", 
    img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?crop=entropy&cs=tinysrgb&fit=crop&w=400&h=250"
  },
  { 
    title: "Cybersecurity in 2025", 
    category: "Tech", 
    date: "2025-07-20", 
    desc: "Top challenges and solutions in cybersecurity today.", 
    img: "https://images.unsplash.com/photo-1605902711622-cfb43c4437d7?crop=entropy&cs=tinysrgb&fit=crop&w=400&h=250"
  },
  { 
    title: "Rise of Quantum Computing", 
    category: "Tech", 
    date: "2025-07-05", 
    desc: "Understanding how quantum computers change everything.", 
    img: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?crop=entropy&cs=tinysrgb&fit=crop&w=400&h=250"
  },
  { 
    title: "My Trip to Paris", 
    category: "Travel", 
    date: "2025-08-25", 
    desc: "Sharing my amazing travel experience in the city of lights.", 
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?crop=entropy&cs=tinysrgb&fit=crop&w=400&h=250"
  },
  { 
    title: "Exploring Berlin", 
    category: "Travel", 
    date: "2025-08-10", 
    desc: "Discovering history, culture, and modern life in Berlin.", 
    img: "https://images.unsplash.com/photo-1524661135-423995f22d0b?crop=entropy&cs=tinysrgb&fit=crop&w=400&h=250"
  },
  { 
    title: "Backpacking in Mexico", 
    category: "Travel", 
    date: "2025-07-22", 
    desc: "Tips and stories from my backpacking adventure in Mexico.", 
    img: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?w=400&h=250&fit=crop"
  },
  { 
    title: "The Beauty of New Zealand", 
    category: "Travel", 
    date: "2025-07-12", 
    desc: "Exploring stunning landscapes and friendly culture.", 
    img: "https://images.unsplash.com/photo-1502786129293-79981df4e689?crop=entropy&cs=tinysrgb&fit=crop&w=400&h=250"
  },
  { 
    title: "A Weekend in Bali", 
    category: "Travel", 
    date: "2025-06-30", 
    desc: "Relaxing beaches and culture in Bali.", 
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?crop=entropy&cs=tinysrgb&fit=crop&w=400&h=250"
  },
  { 
    title: "Delicious Pasta Recipe", 
    category: "Food", 
    date: "2025-08-20", 
    desc: "A quick and easy pasta recipe you can make in 20 minutes.", 
    img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?crop=entropy&cs=tinysrgb&fit=crop&w=400&h=250"
  },
  { 
    title: "Healthy Breakfast Ideas", 
    category: "Food", 
    date: "2025-08-05", 
    desc: "Start your day right with these nutritious meals.", 
    img: "https://images.unsplash.com/photo-1551218808-94e220e084d2?crop=entropy&cs=tinysrgb&fit=crop&w=400&h=250"
  },
  { 
    title: "Street Food in Spain", 
    category: "Food", 
    date: "2025-07-25", 
    desc: "Exploring the best street food from Pierra, Spain.", 
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?crop=entropy&cs=tinysrgb&fit=crop&w=400&h=250"
  },
  { 
    title: "Easy Homemade Pizza", 
    category: "Food", 
    date: "2025-07-08", 
    desc: "Step-by-step guide to making Italian pizza at home.", 
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?crop=entropy&cs=tinysrgb&fit=crop&w=400&h=250"
  },
  { 
    title: "Best Desserts of 2025", 
    category: "Food", 
    date: "2025-06-28", 
    desc: "A roundup of the most popular desserts this year.", 
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?crop=entropy&cs=tinysrgb&fit=crop&w=400&h=250"
  }
];

let currentCategory = "All";
let searchTerm = "";
let postsContainer;
let searchInput;
let filterBtns;

function renderPosts() {
  if (!postsContainer) return;
  let filteredPosts = posts.filter(post =>
    (currentCategory === "All" || post.category === currentCategory) &&
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  postsContainer.innerHTML = filteredPosts.length
    ? filteredPosts.map(post => `
      <div class="post-card">
        <img src="${post.img}" alt="${post.title}">
        <span class="post-category ${post.category}">${post.category}</span>
        <div class="post-content">
          <h3 class="post-title">${post.title}</h3>
          <p class="post-date">${post.date}</p>
          <p class="post-desc">${post.desc}</p>
        </div>
      </div>
    `).join("")
    : `<p class="no-posts">No posts found.</p>`;
}

function enhanceCardInteractions() {
  const cards = document.querySelectorAll('.post-card');
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-15px) scale(1.02) rotateY(5deg)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1) rotateY(0deg)';
    });
  });
}

function smoothScrollEffect() {
  document.documentElement.style.scrollBehavior = 'smooth';
}

document.addEventListener('DOMContentLoaded', function() {
  postsContainer = document.getElementById("postsContainer");
  searchInput = document.getElementById("searchInput");
  filterBtns = document.querySelectorAll(".filter-btn");
  searchInput.addEventListener("input", e => {
    searchTerm = e.target.value;
    renderPosts();
  });
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.category;
      renderPosts();
    });
  });
  enhanceCardInteractions();
  smoothScrollEffect();
  addTypingEffect();
  addRippleEffect();
  renderPosts();
  const originalRenderPosts = renderPosts;
  renderPosts = function() {
    originalRenderPosts();
    setTimeout(enhanceCardInteractions, 100);
  };
});

let typingTimer;
function addTypingEffect() {
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      clearTimeout(typingTimer);
      this.style.transform = 'scale(1.02)';
      typingTimer = setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 150);
    });
  }
}

function addRippleEffect() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
      `;
      this.appendChild(ripple);
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}

const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    to {
      transform: scale(2);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Sample posts data
const samplePosts = [
    {
        id: 1,
        title: "Introduction to Web Development",
        description: "A comprehensive guide to getting started with web development, covering HTML, CSS, and JavaScript fundamentals.",
        category: "Web Dev",
        date: "2026-02-01",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=220&fit=crop"
    },
    {
        id: 2,
        title: "Machine Learning Basics",
        description: "Explore the fundamentals of machine learning, including supervised learning, unsupervised learning, and neural networks.",
        category: "AI & ML",
        date: "2026-01-28",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=220&fit=crop"
    },
    {
        id: 3,
        title: "Understanding Databases",
        description: "Deep dive into database design, SQL queries, and optimization techniques for building scalable applications.",
        category: "Database",
        date: "2026-01-25",
        image: "https://images.pexels.com/photos/3062564/pexels-photo-3062564.jpeg?w=400&h=220&fit=crop"
    },
    {
        id: 4,
        title: "JavaScript ES6 Features",
        description: "Discover modern JavaScript features introduced in ES6, including arrow functions, destructuring, and async/await.",
        category: "JavaScript",
        date: "2026-01-22",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=220&fit=crop"
    },
    {
        id: 5,
        title: "Cybersecurity Best Practices",
        description: "Learn essential cybersecurity measures to protect your applications and data from common threats and vulnerabilities.",
        category: "Security",
        date: "2026-01-20",
        image: "https://images.pexels.com/photos/60504/security-lock-chain-privacy-policy-60504.jpeg?w=400&h=220&fit=crop"
    },
    {
        id: 6,
        title: "React Tutorial for Beginners",
        description: "A beginner-friendly guide to learning React, covering components, hooks, state management, and routing.",
        category: "React",
        date: "2026-01-18",
        image: "https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?w=400&h=220&fit=crop"
    },
    {
        id: 7,
        title: "Cloud Computing with AWS",
        description: "Explore AWS services for deploying scalable applications, managing infrastructure, and optimizing costs.",
        category: "Cloud",
        date: "2026-01-15",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=220&fit=crop"
    },
    {
        id: 8,
        title: "REST API Design Principles",
        description: "Learn how to design robust and scalable REST APIs following best practices and design patterns.",
        category: "Backend",
        date: "2026-01-12",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=220&fit=crop"
    },
    {
        id: 9,
        title: "Git Version Control Mastery",
        description: "Master Git workflows, branching strategies, and collaboration techniques for professional development teams.",
        category: "DevOps",
        date: "2026-01-10",
        image: "https://images.pexels.com/photos/7974/pexels-photo.jpg?w=400&h=220&fit=crop"
    },
    {
        id: 10,
        title: "Mobile App Development Guide",
        description: "Complete guide to developing mobile applications using React Native and Flutter for iOS and Android platforms.",
        category: "Mobile",
        date: "2026-01-08",
        image: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?w=400&h=220&fit=crop"
    }
];

/**
 * Display sample posts in the posts container
 */
function displayPosts() {
    const container = document.getElementById('postsContainer');

    if (!container) {
        console.error('Posts container not found');
        return;
    }

    container.innerHTML = samplePosts.map(post => `
        <div class="col-lg-6 col-xl-4">
            <div class="post-card">
                <img src="${post.image}" alt="${post.title}" class="post-image">
                <div class="post-body">
                    <span class="post-category">${post.category}</span>
                    <h3 class="post-title">${post.title}</h3>
                    <p class="post-description">${post.description}</p>
                    <div class="post-meta">
                        <span>📅 ${new Date(post.date).toLocaleDateString()}</span>
                        <span>⏱️ 5 min read</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

/**
 * Initialize the page after DOM is fully loaded
 */
document.addEventListener('DOMContentLoaded', displayPosts);

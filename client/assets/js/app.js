const API_BASE = "http://localhost:5000/api";

const $ = id => document.getElementById(id);

// ========== UTILITY FUNCTIONS ==========
function showError(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-danger alert-dismissible fade show';
    alert.innerHTML = `
        ❌ ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.insertBefore(alert, document.body.firstChild);
    setTimeout(() => alert.remove(), 4000);
}

function showSuccess(message) {
    const alert = document.createElement('div');
    alert.className = 'alert alert-success alert-dismissible fade show';
    alert.innerHTML = `
        ✅ ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.insertBefore(alert, document.body.firstChild);
    setTimeout(() => alert.remove(), 3000);
}

function setLoading(btn, isLoading) {
    if (isLoading) {
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Loading...';
    } else {
        btn.disabled = false;
        btn.innerHTML = btn.dataset.originalText || 'Submit';
    }
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ========== AUTH LOGIC ==========
// Check if already logged in
document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('token') && window.location.pathname.includes('login')) {
        window.location.href = 'profile.html';
    }
});

// REGISTER
if ($('btn-register')) {
    $('btn-register').dataset.originalText = $('btn-register').innerHTML;
    $('btn-register').addEventListener('click', async () => {
        const username = $('reg-username').value.trim();
        const email = $('reg-email').value.trim();
        const password = $('reg-password').value;

        // Validation
        if (!username || username.length < 3) {
            showError('Username must be at least 3 characters');
            return;
        }
        if (!validateEmail(email)) {
            showError('Please enter a valid email');
            return;
        }
        if (!password || password.length < 6) {
            showError('Password must be at least 6 characters');
            return;
        }

        setLoading($('btn-register'), true);
        try {
            const res = await fetch(`${API_BASE}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password })
            });
            const data = await res.json();

            if (res.ok) {
                showSuccess('✨ Account created! Redirecting to login...');
                setTimeout(() => {
                    $('reg-username').value = '';
                    $('reg-email').value = '';
                    $('reg-password').value = '';
                    window.location.href = 'login.html';
                }, 2000);
            } else {
                showError(data.errors?.email || data.message || 'Registration failed');
            }
        } catch (err) {
            showError('Network error: ' + err.message);
        } finally {
            setLoading($('btn-register'), false);
        }
    });
}

// LOGIN
if ($('btn-login')) {
    $('btn-login').dataset.originalText = $('btn-login').innerHTML;
    $('btn-login').addEventListener('click', async () => {
        const email = $('login-email').value.trim();
        const password = $('login-password').value;

        // Validation
        if (!validateEmail(email)) {
            showError('Please enter a valid email');
            return;
        }
        if (!password) {
            showError('Please enter your password');
            return;
        }

        setLoading($('btn-login'), true);
        try {
            const res = await fetch(`${API_BASE}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();

            if (data.token) {
                localStorage.setItem('token', data.token);
                showSuccess('🎉 Welcome! Redirecting to your profile...');
                setTimeout(() => {
                    $('login-email').value = '';
                    $('login-password').value = '';
                    window.location.href = 'profile.html';
                }, 1500);
            } else {
                showError(data.message || 'Login failed');
            }
        } catch (err) {
            showError('Network error: ' + err.message);
        } finally {
            setLoading($('btn-login'), false);
        }
    });
}


// ========== POST MANAGEMENT ==========
// CREATE POST
if ($('btn-create-post')) {
    $('btn-create-post').dataset.originalText = $('btn-create-post').innerHTML;
    $('btn-create-post').addEventListener('click', async () => {
        const title = $('post-title').value.trim();
        const content = $('post-content').value.trim();
        const category = $('post-category').value;
        const token = localStorage.getItem('token');

        // Validation
        if (!title || title.length < 5) {
            showError('Post title must be at least 5 characters');
            return;
        }
        if (!content || content.length < 10) {
            showError('Post content must be at least 10 characters');
            return;
        }
        if (!category) {
            showError('Please select a category');
            return;
        }

        setLoading($('btn-create-post'), true);
        try {
            const res = await fetch(`${API_BASE}/posts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ title, content, category })
            });

            if (res.ok) {
                showSuccess('🎉 Post published successfully!');
                $('post-title').value = '';
                $('post-content').value = '';
                $('post-category').value = '';
                loadPosts();
            } else {
                const data = await res.json();
                showError(data.message || 'Failed to create post');
            }
        } catch (err) {
            showError('Network error: ' + err.message);
        } finally {
            setLoading($('btn-create-post'), false);
        }
    });
}

// REFRESH POSTS
if ($('btn-refresh')) {
    $('btn-refresh').addEventListener('click', loadPosts);
}

// LOAD POSTS
async function loadPosts() {
    const token = localStorage.getItem('token');
    if (!token) return showError('Login first');

    try {
        const res = await fetch(`${API_BASE}/posts`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const posts = await res.json();
        const list = $('posts-list');
        if (!list) return;

        list.innerHTML = '';

        if (!Array.isArray(posts) || posts.length === 0) {
            list.innerHTML = '<li class="list-group-item text-center text-muted">No posts yet. Create your first post!</li>';
            return;
        }

        posts.forEach(p => {
            const li = document.createElement('li');
            li.className = 'list-group-item';
            li.innerHTML = `
                <div class="d-flex w-100 justify-content-between align-items-start">
                    <div class="flex-grow-1">
                        <h5 class="mb-1 fw-bold">${escapeHtml(p.title || '(no title)')}</h5>
                        <span class="badge bg-info">${p.category}</span>
                        <p class="mb-1 mt-2">${escapeHtml(p.content.substring(0, 100) || '')}...</p>
                    </div>
                    <small class="text-muted">${new Date(p.createdAt).toLocaleString()}</small>
                </div>
            `;
            list.appendChild(li);
        });
    } catch (err) {
        showError('Error loading posts: ' + err.message);
    }
}


// ========== HELPER FUNCTION ==========
function escapeHtml(s) {
    if (!s) return '';
    return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": "&#39;" })[c]);
}

// ========== LOGOUT ==========
function logout() {
    localStorage.removeItem('token');
    showSuccess('Goodbye! Logging you out...');
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1000);
}

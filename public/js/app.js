// Utility for showing notifications
function showNotification(message, isError = false) {
    const notif = document.getElementById('notification');
    if (!notif) return;
    
    notif.textContent = message;
    if (isError) {
        notif.classList.add('error');
    } else {
        notif.classList.remove('error');
    }
    
    notif.classList.add('show');
    
    setTimeout(() => {
        notif.classList.remove('show');
    }, 3000);
}

// Handle Login Form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        try {
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();
            
            if (data.success) {
                // Redirect to dashboard
                window.location.href = '/dashboard.html';
            } else {
                showNotification(data.message || 'Login failed', true);
            }
        } catch (err) {
            showNotification('Error connecting to server', true);
        }
    });
}

// Handle Logout
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        // Clear any auth tokens in real app
        window.location.href = '/';
    });
}

// Load Dashboard Equipment
const equipmentGrid = document.getElementById('equipmentGrid');
if (equipmentGrid) {
    async function loadEquipment() {
        try {
            const res = await fetch('/api/equipment');
            const data = await res.json();
            
            equipmentGrid.innerHTML = '';
            
            data.forEach(eq => {
                let statusClass = 'status-passed';
                if (eq.status === 'MAINTENANCE DUE') statusClass = 'status-maint';
                if (eq.status === 'CRITICAL ALERT') statusClass = 'status-alert';
                
                const card = document.createElement('div');
                card.className = 'equipment-card';
                card.innerHTML = `
                    <div class="card-content">
                        <img src="${eq.image}" alt="${eq.name}" class="equipment-img">
                        <div class="equipment-details">
                            <div class="eq-id">${eq.id}</div>
                            <div class="eq-name">${eq.name}</div>
                            <div class="status-badge ${statusClass}">${eq.status}</div>
                            
                            <div class="eq-meta">
                                <div class="meta-item">
                                    <span style="display:flex; align-items:center; gap:0.25rem;">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                                    Last Inspected:</span>
                                    <strong>${eq.lastInspected}</strong>
                                </div>
                                <div class="meta-item">
                                    <span style="display:flex; align-items:center; gap:0.25rem;">
                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                                    Location:</span>
                                    <strong>${eq.location}</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                    <button class="btn btn-primary btn-full start-ins-btn" data-id="${eq.id}" data-name="${eq.name}">START INSPECTION →</button>
                `;
                equipmentGrid.appendChild(card);
            });
            
            // Add listeners to start buttons
            document.querySelectorAll('.start-ins-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = e.target.getAttribute('data-id');
                    const name = e.target.getAttribute('data-name');
                    sessionStorage.setItem('inspection_eq_id', id);
                    sessionStorage.setItem('inspection_eq_name', name);
                    window.location.href = '/inspection.html';
                });
            });
            
        } catch (err) {
            equipmentGrid.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:red;">Failed to load equipment data.</div>';
        }
    }
    
    loadEquipment();
}

// Handle Inspection Page Init
const inspectionForm = document.getElementById('inspectionForm');
if (inspectionForm) {
    const eqId = sessionStorage.getItem('inspection_eq_id');
    const eqName = sessionStorage.getItem('inspection_eq_name');
    
    if (eqId && eqName) {
        document.getElementById('ins-eq-id').textContent = eqId;
        document.getElementById('ins-eq-name').textContent = eqName;
    } else {
        // Fallback for direct URL access without selection
        document.getElementById('ins-eq-id').textContent = 'EQ-UNKNOWN';
        document.getElementById('ins-eq-name').textContent = 'Unselected Equipment';
    }
    
    inspectionForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const conditionOk = document.querySelector('input[name="conditionOk"]:checked')?.value;
        const safetyCheck = document.querySelector('input[name="safetyCheck"]:checked')?.value;
        const remarks = document.getElementById('remarks').value;
        const imageBase64 = document.getElementById('imageBase64').value;
        
        if (!conditionOk || !safetyCheck) {
            showNotification('Please complete all mandatory checkpoints.', true);
            return;
        }
        
        const payload = {
            equipmentId: eqId || 'UNKNOWN',
            equipmentName: eqName || 'N/A',
            conditionOk,
            safetyCheck,
            remarks,
            imageBase64
        };
        
        try {
            const res = await fetch('/api/inspection', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            
            const data = await res.json();
            
            if (data.success) {
                showNotification('Inspection submitted successfully!');
                setTimeout(() => {
                    window.location.href = '/dashboard.html';
                }, 1500);
            } else {
                showNotification('Submission failed.', true);
            }
        } catch (err) {
            showNotification('Error submitting inspection', true);
        }
    });
}

// --- Mobile Navigation Logic ---
document.addEventListener('DOMContentLoaded', () => {
    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }

    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');

    if (menuToggle && sidebar && sidebarOverlay) {
        const toggleSidebar = () => {
            sidebar.classList.toggle('show');
            sidebarOverlay.classList.toggle('show');
            
            // Prevent body scrolling when menu is open
            if (sidebar.classList.contains('show')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        };

        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleSidebar();
        });

        sidebarOverlay.addEventListener('click', toggleSidebar);

        // Close sidebar on navigation (useful for mobile)
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    sidebar.classList.remove('show');
                    sidebarOverlay.classList.remove('show');
                    document.body.style.overflow = '';
                }
            });
        });
    }

    // --- Header Dropdown Logic ---
    const dropdownGroups = [
        { btn: 'notificationBtn', menu: 'notificationDropdown' },
        { btn: 'settingsBtn', menu: 'settingsDropdown' },
        { btn: 'profileBtn', menu: 'profileDropdown' }
    ];

    dropdownGroups.forEach(group => {
        const btn = document.getElementById(group.btn);
        const menu = document.getElementById(group.menu);

        if (btn && menu) {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                
                // Close others
                dropdownGroups.forEach(other => {
                    if (other.btn !== group.btn) {
                        const otherMenu = document.getElementById(other.menu);
                        if (otherMenu) otherMenu.classList.remove('show');
                    }
                });

                menu.classList.toggle('show');
            });
        }
    });

    // Close on outside click
    window.addEventListener('click', () => {
        dropdownGroups.forEach(group => {
            const menu = document.getElementById(group.menu);
            if (menu) menu.classList.remove('show');
        });
    });

    // Handle Header Logout
    const headerLogoutBtns = document.querySelectorAll('#headerLogoutBtn');
    headerLogoutBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = '/'; // Existing logout logic
        });
    });

    // Handle Theme Toggle
    const changeThemeBtns = document.querySelectorAll('#changeThemeBtn');
    changeThemeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isDark = document.body.classList.toggle('dark-theme');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            showNotification(`Theme updated to ${isDark ? 'Dark' : 'Light'} mode!`);
        });
    });
});


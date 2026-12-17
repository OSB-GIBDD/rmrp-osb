// header.js
const headerCSS = `
    .warning-bar { background-color: #0d1b2a; color: #ffffff; text-align: center; font-size: 13px; padding: 8px 10px; font-weight: 500; }
    header { background-color: #132a45; color: white; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; padding: 15px 50px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); position: relative; z-index: 100; }
    .logo-area { display: flex; align-items: center; gap: 12px; font-size: 18px; font-weight: 700; letter-spacing: 1px; justify-self: start; }
    .logo-area img { height: 40px; width: auto; object-fit: contain; }
    header nav { display: flex; gap: 25px; justify-self: center; align-items: center; }
    header nav a { color: #cfd8e3; text-decoration: none; font-size: 15px; font-weight: 500; transition: color 0.3s ease; cursor: pointer; }
    header nav a:hover, header nav a.active-link { color: #ffffff; font-weight: bold; }
    .header-right { display: flex; gap: 15px; align-items: center; justify-self: end; }
    .admin-btn { background: #d4af37; color: #132a45; padding: 8px 15px; border-radius: 4px; font-weight: bold; text-decoration: none; display: none; transition: 0.3s; font-size: 14px; }
    .admin-btn:hover { background: #f1c40f; }
    .profile-menu { position: relative; display: none; padding-bottom: 15px; margin-bottom: -15px; }
    .profile-btn { background-color: #1e5aa8; color: white; border: none; padding: 8px 20px; border-radius: 4px; font-weight: 500; cursor: pointer; font-size: 14px; }
    .dropdown-content { display: none; position: absolute; right: 0; top: 100%; background-color: #ffffff; min-width: 160px; box-shadow: 0px 8px 16px 0px rgba(0,0,0,0.2); z-index: 100; border-radius: 4px; overflow: hidden; }
    .dropdown-content a { color: #333; padding: 12px 16px; text-decoration: none; display: block; font-size: 14px; }
    .dropdown-content a:hover { background-color: #f1f1f1; color: #e74c3c; }
    .profile-menu:hover .dropdown-content { display: block; }
    @media (max-width: 900px) {
        header { display: flex; flex-direction: column; gap: 15px; padding: 15px 20px; }
        header nav { flex-wrap: wrap; justify-content: center; }
    }
`;
const styleTag = document.createElement('style');
styleTag.textContent = headerCSS;
document.head.appendChild(styleTag);

const headerHTML = `
<div class="warning-bar">Внимание! Данный сайт является частью игрового RP проекта RMRP и не имеет отношения к реальным государственным структурам.</div>
<header>
    <div class="logo-area">
        <img src="Рублевка.png" alt="Рублевка">
        <span>ОСБ УГИБДД МВД РФО</span>
    </div>
    <nav>
        <a href="index.html" data-page="index">Главная</a>
        <a href="polozhenie.html" data-page="polozhenie">Положение</a>
        <a href="documentation.html" data-page="documentation">Документация</a>
        <a href="press.html" data-page="press">Пресс-служба</a>
        <a href="wanted.html" data-page="wanted" style="color: #fca5a5;">🔴 Розыск</a>
        <a href="database.html" id="dbLinkHeader" style="display: none; color: #d4af37; font-weight: bold;">🔒 База данных</a>
    </nav>
    <div class="header-right">
        <a href="database.html#users" id="adminHeaderBtn" class="admin-btn">⚙️ Управление</a>
        <div class="profile-menu" id="profileMenu">
            <button class="profile-btn" id="profileBtnName">...</button>
            <div class="dropdown-content">
                <a href="#" id="logoutBtnHeader">Выйти из системы</a>
            </div>
        </div>
        <button class="profile-btn" id="loginBtnHeader" style="background-color: #1e5aa8;">Войти</button>
    </div>
</header>
`;
const container = document.getElementById('header-container');
if (container) container.innerHTML = headerHTML;

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('header nav a').forEach(link => {
    const pageAttr = link.getAttribute('data-page');
    if (pageAttr && currentPage.includes(pageAttr)) {
        link.classList.add('active-link');
    }
});

const loginBtn = document.getElementById('loginBtnHeader');
const profileMenu = document.getElementById('profileMenu');
const profileBtnName = document.getElementById('profileBtnName');
const logoutBtnHeader = document.getElementById('logoutBtnHeader');
const dbLink = document.getElementById('dbLinkHeader');
const adminHeaderBtn = document.getElementById('adminHeaderBtn');

function applyUserToUI(name, role) {
    loginBtn.style.display = 'none';
    profileMenu.style.display = 'block';
    profileBtnName.innerText = name;

    if (role === 'Нет роли') {
        // Полностью забрали роль — ведёт себя как незарегистрированный
        dbLink.style.display = 'none';
        adminHeaderBtn.style.display = 'none';
    } else {
        dbLink.style.display = 'inline-block';
        if (role === 'Руководство') {
            adminHeaderBtn.style.display = 'inline-block';
        } else {
            adminHeaderBtn.style.display = 'none';
        }
    }
}

function applyLoggedOutUI() {
    loginBtn.style.display = 'block';
    profileMenu.style.display = 'none';
    dbLink.style.display = 'none';
    adminHeaderBtn.style.display = 'none';
    loginBtn.innerText = 'Войти';
    loginBtn.onclick = () => { window.location.href = 'login.html'; };
}

const cached = JSON.parse(localStorage.getItem('osb_cached_user') || 'null');
if (cached) {
    applyUserToUI(cached.name, cached.role);
} else {
    applyLoggedOutUI();
}

logoutBtnHeader.onclick = async (e) => {
    e.preventDefault();
    try {
        const { initializeApp, getApps } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js");
        const { getAuth, signOut } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js");
        const config = { apiKey: "AIzaSyAKVpAhsfhU7AE_gyF4B1R74q62WLVy0mI", authDomain: "osb-gibdd.firebaseapp.com", projectId: "osb-gibdd", storageBucket: "osb-gibdd.firebasestorage.app", messagingSenderId: "875045634025", appId: "1:875045634025:web:8024d841f1c09a703c9578" };
        const app = getApps().length === 0 ? initializeApp(config) : getApps()[0];
        await signOut(getAuth(app));
    } catch(err) { console.error(err); }
    localStorage.removeItem('osb_cached_user');
    window.location.reload();
};

(async () => {
    try {
        const { initializeApp, getApps } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js");
        const { getAuth, onAuthStateChanged } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js");
        const { getFirestore, doc, getDoc } = await import("https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js");
        
        const config = { apiKey: "AIzaSyAKVpAhsfhU7AE_gyF4B1R74q62WLVy0mI", authDomain: "osb-gibdd.firebaseapp.com", projectId: "osb-gibdd", storageBucket: "osb-gibdd.firebasestorage.app", messagingSenderId: "875045634025", appId: "1:875045634025:web:8024d841f1c09a703c9578" };
        const app = getApps().length === 0 ? initializeApp(config) : getApps()[0];
        const auth = getAuth(app);
        const db = getFirestore(app);
        
        onAuthStateChanged(auth, async (user) => {
            if (user) {
                try {
                    const userDocSnap = await getDoc(doc(db, "users", user.uid));
                    let name = user.email, role = "Сотрудник";
                    if (userDocSnap.exists()) {
                        const data = userDocSnap.data();
                        name = data.fullName || user.email;
                        role = data.role || "Сотрудник";
                    }
                    applyUserToUI(name, role);
                    localStorage.setItem('osb_cached_user', JSON.stringify({ name, role, email: user.email }));
                } catch(err) { console.error(err); }
            } else {
                applyLoggedOutUI();
                localStorage.removeItem('osb_cached_user');
            }
        });
    } catch(err) { console.error(err); }
})();
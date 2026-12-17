const notificationCSS = `
    #custom-toast-container { position: fixed; top: 20px; right: 20px; z-index: 99999; display: flex; flex-direction: column; gap: 10px; pointer-events: none; }
    .custom-toast { min-width: 300px; max-width: 400px; background: #ffffff; color: #333; padding: 15px 20px; border-radius: 8px; box-shadow: 0 10px 30px rgba(0,0,0,0.15); display: flex; align-items: center; gap: 12px; font-family: 'Roboto', sans-serif; font-size: 14px; font-weight: 500; border-left: 5px solid #1e5aa8; transform: translateX(120%); transition: transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55), opacity 0.3s; opacity: 0; pointer-events: auto; }
    .custom-toast.show { transform: translateX(0); opacity: 1; }
    .custom-toast-icon { font-size: 20px; }
    .custom-toast.toast-success { border-left-color: #27ae60; }
    .custom-toast.toast-error { border-left-color: #e74c3c; }
    .custom-toast.toast-info { border-left-color: #f39c12; }
    #custom-confirm-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(15, 23, 42, 0.6); backdrop-filter: blur(3px); z-index: 100000; display: none; justify-content: center; align-items: center; font-family: 'Roboto', sans-serif; }
    .custom-confirm-box { background: #ffffff; padding: 30px; border-radius: 12px; max-width: 400px; width: 90%; text-align: center; box-shadow: 0 20px 40px rgba(0,0,0,0.2); animation: popIn 0.3s ease-out; }
    @keyframes popIn { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
    .custom-confirm-title { font-size: 20px; color: #132a45; margin-bottom: 15px; font-weight: 700; }
    .custom-confirm-text { font-size: 15px; color: #64748b; margin-bottom: 25px; line-height: 1.5; }
    .custom-confirm-buttons { display: flex; gap: 10px; justify-content: center; }
    .custom-confirm-buttons button { padding: 10px 24px; border: none; border-radius: 6px; font-weight: bold; cursor: pointer; font-size: 14px; transition: 0.2s; font-family: 'Roboto', sans-serif; }
    .custom-btn-yes { background: #e74c3c; color: white; }
    .custom-btn-yes:hover { background: #c0392b; }
    .custom-btn-no { background: #e2e8f0; color: #333; }
    .custom-btn-no:hover { background: #cbd5e1; }
`;
const styleTag = document.createElement('style');
styleTag.textContent = notificationCSS;
document.head.appendChild(styleTag);

const toastContainer = document.createElement('div');
toastContainer.id = 'custom-toast-container';
document.body.appendChild(toastContainer);

const confirmOverlay = document.createElement('div');
confirmOverlay.id = 'custom-confirm-overlay';
confirmOverlay.innerHTML = `
    <div class="custom-confirm-box">
        <div class="custom-confirm-title" id="cc-title">Подтверждение</div>
        <div class="custom-confirm-text" id="cc-text">Вы уверены?</div>
        <div class="custom-confirm-buttons">
            <button class="custom-btn-yes" id="cc-yes">Да, подтвердить</button>
            <button class="custom-btn-no" id="cc-no">Отмена</button>
        </div>
    </div>
`;
document.body.appendChild(confirmOverlay);

window.showToast = function(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `custom-toast toast-${type}`;
    let icon = 'ℹ️';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '🚫';
    toast.innerHTML = `<span class="custom-toast-icon">${icon}</span><span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 400); }, 4000);
};

window.showConfirm = function(title, message) {
    return new Promise((resolve) => {
        document.getElementById('cc-title').innerText = title;
        document.getElementById('cc-text').innerText = message;
        const btnYes = document.getElementById('cc-yes');
        const btnNo = document.getElementById('cc-no');
        const overlay = document.getElementById('custom-confirm-overlay');
        const newBtnYes = btnYes.cloneNode(true);
        const newBtnNo = btnNo.cloneNode(true);
        btnYes.parentNode.replaceChild(newBtnYes, btnYes);
        btnNo.parentNode.replaceChild(newBtnNo, btnNo);
        overlay.style.display = 'flex';
        newBtnYes.onclick = () => { overlay.style.display = 'none'; resolve(true); };
        newBtnNo.onclick = () => { overlay.style.display = 'none'; resolve(false); };
    });
};
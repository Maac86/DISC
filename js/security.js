/**
 * DISC Test Security Layer - Iframe Protected
 */

(function () {
    const SESSION_KEY = 'disc_auth_active';

    document.addEventListener('DOMContentLoaded', () => {
        const appContainer = document.querySelector('.app-container');

        // Check if authorized (session storage is shared on same origin)
        if (sessionStorage.getItem(SESSION_KEY) !== 'true') {
            // Not authorized! Redirect to the main launcher
            if (window.self !== window.top) {
                // If in iframe but not auth, tell parent or just hide
                document.body.innerHTML = '<div style="color:white; text-align:center; padding:50px;">Acceso no autorizado.</div>';
            } else {
                // If direct access, go back to index.html
                window.location.href = 'index.html';
            }
            return;
        }

        // Authorized! Show content
        if (appContainer) appContainer.style.visibility = 'visible';
        
        enableProtection();

        function enableProtection() {
            document.addEventListener('contextmenu', e => e.preventDefault());
            document.addEventListener('keydown', e => {
                if ((e.ctrlKey && (e.key === 'c' || e.key === 'u' || e.key === 's')) || e.key === 'F12') e.preventDefault();
            });
            document.addEventListener('dragstart', e => e.preventDefault());
        }
    });
})();

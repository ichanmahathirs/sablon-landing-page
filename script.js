// Mobile Menu Toggle Logic
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });
    }
});

// Custom Toast Notification Function (Replaces alert())
function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    // Create toast element
    const toast = document.createElement('div');
    
    // Style the toast using Tailwind utility classes
    toast.className = 'bg-[#0F172A] text-white px-6 py-4 rounded-lg shadow-2xl transform translate-y-10 opacity-0 transition-all duration-300 flex items-center gap-3 border-l-4 border-[#F97316]';
    toast.innerHTML = `
        <i class="fas fa-check-circle text-[#F97316] text-xl"></i>
        <span class="font-medium">${message}</span>
    `;
    
    // Append to container
    container.appendChild(toast);
    
    // Animate in (using requestAnimationFrame to ensure CSS transition applies)
    requestAnimationFrame(() => {
        toast.classList.remove('translate-y-10', 'opacity-0');
    });
    
    // Remove after 3 seconds
    setTimeout(() => {
        // Animate out
        toast.classList.add('translate-y-10', 'opacity-0');
        // Wait for transition to finish before removing from DOM
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
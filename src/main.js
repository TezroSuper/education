import { renderEducationHome } from './components/home.js';
import { renderCoursesList } from './components/courses.js';

const loadEduApp = (state = 'home', categoryKey = '', categoryName = '') => {
    const root = document.getElementById('app-root');
    if (!root) return;

    const wrapLayout = (content) => `
        <header class="w-full bg-white border-b border-gray-200 p-3 flex items-center justify-between sticky top-0 z-40">
            <button onclick="window.location.href='http://localhost:5173'" class="p-1 text-gray-600 active:scale-90 transition-transform">
                <span class="material-icons text-xl block">arrow_forward</span>
            </button>
            <div class="flex items-center gap-1.5">
                <span class="text-[8px] font-black text-white bg-indigo-600 px-1.5 py-0.5 rounded uppercase tracking-wider">EDUCATION</span>
                <img src="/public/logo.png" class="h-6 object-contain" alt="Tezro">
            </div>
        </header>
        <div class="flex-grow overflow-y-auto bg-gray-50">${content}</div>
    `;

    if (state === 'home') root.innerHTML = wrapLayout(renderEducationHome());
    else if (state === 'courses') root.innerHTML = wrapLayout(renderCoursesList(categoryKey, categoryName));
};

window.loadEduTab = (state) => loadEduApp(state);
window.loadEduCategory = (key, name) => loadEduApp('courses', key, name);

// 💸 فکسڈ ہک: سیدھا مرکزی بینک کے پورٹ پر ڈیٹا ٹرانسمٹ کریں
window.triggerEduCheckout = (name, fee) => {
    const cleanFee = fee.replace('Rs.', '').trim();
    window.location.href = `http://localhost:5174?item=${encodeURIComponent(name)}&amount=Rs.${cleanFee}&ref=education`;
};

document.addEventListener('DOMContentLoaded', () => loadEduApp('home'));

export const renderEduCheckout = (itemName, fee) => {
    return `
    <main class="p-4 space-y-4 select-none pb-24">
        
        <div class="bg-white border border-gray-200 rounded-2xl shadow-xl p-4 space-y-4 relative overflow-hidden text-right">
            <div class="absolute top-0 inset-x-0 h-1.5 bg-indigo-600"></div>

            <div class="text-center py-2 space-y-1">
                <div class="w-9 h-9 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto border border-indigo-100">
                    <span class="material-icons text-xl font-black">school</span>
                </div>
                <h2 class="text-xs font-black text-gray-900 uppercase tracking-wide mt-1">کورس داخلہ کنفرم!</h2>
                <p class="text-[7.5px] font-bold text-gray-400">ٹیزرو ڈیجیٹل ایجوکیشن سسٹم</p>
            </div>

            <div class="space-y-1.5 bg-gray-50 border border-gray-100 p-2.5 rounded-xl">
                <div class="flex justify-between items-center text-[9px] font-bold text-gray-600">
                    <span>کورس / ٹیوٹر کا نام</span>
                    <span class="font-black text-gray-800">${itemName}</span>
                </div>
                <div class="flex justify-between items-center text-[9px] font-bold text-gray-600">
                    <span>ٹیوشن / داخلہ فیس</span>
                    <span class="font-mono">${fee}</span>
                </div>
                <hr class="border-gray-200 my-1">
                <div class="flex justify-between items-center text-[11px] font-black text-gray-900">
                    <span>کل کٹوتی (Tezro Bank Wallet)</span>
                    <span class="font-mono text-indigo-700">${fee}</span>
                </div>
            </div>

            <div class="border border-indigo-100 bg-indigo-50/30 p-2.5 rounded-xl flex items-center justify-between text-right">
                <span class="text-[7.5px] font-black text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded border border-indigo-200 uppercase">ADMISSION SECURED</span>
                <div class="min-w-0">
                    <span class="text-[8px] font-black text-gray-800 block">اسٹوڈنٹ پورٹل اسٹیٹس</span>
                    <span class="text-[7px] font-mono font-bold text-gray-400 block mt-0.5">Roll No: TZ-EDU-2291</span>
                </div>
            </div>
            
            <p class="text-[7.5px] font-bold text-gray-400 text-center mt-2">آپ کا کورس لاگ ان پورٹل لنک اور سیکیور ایل ایم ایس (LMS) پاس ورڈ ٹیزرو ہوم والٹ ان باکس میں ٹرانسمٹ کر دیا گیا ہے۔</p>
        </div>

        <button onclick="window.location.href='http://localhost:5173'" class="w-full bg-[#0A192F] hover:bg-[#0D47A1] text-white py-3 rounded-xl font-black text-xs tracking-wide uppercase transition-all shadow-md active:scale-[0.99] flex items-center justify-center gap-1.5">
            <span class="material-icons text-sm">home</span>
            مرکزی ہوم اسکرین پر جائیں
        </button>
    </main>
    `;
};

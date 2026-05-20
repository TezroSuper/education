export const renderCoursesList = (categoryKey, categoryName) => {
    const eduDb = {
        skills: [
            { id: 1, name: 'فل اسٹیک موبائل ایپ ڈویلپمنٹ', provider: 'ٹیزرو ٹیک اکیڈمی', fee: 'Rs. 8,500', rating: '4.9', desc: 'React Native, Node.js اور فکسڈ مائیکرو یو آئی آرکیٹیکچر پر مشتمل 3 ماہ کا لائیو ماسٹر کورس۔' },
            { id: 2, name: 'سائبر سیکیورٹی اور ایتھیکل ہیکنگ', provider: 'شیلڈ نیٹ ورک کورسز', fee: 'Rs. 6,000', rating: '5.0', desc: 'ٹرمکس کمانڈز، گیٹ وے انالیسس اور فائر وال کنٹرول کے لائیو پریکٹیکلز۔' }
        ],
        tutors: [
            { id: 3, name: 'پروفیسر عثمان غنی (فزکس/میتھ)', provider: 'ایف ایس سی و او لیول اسپیشلسٹ', fee: 'Rs. 12,000 / ماہ', rating: '4.8', desc: 'گھر پر وزٹ یا آن لائن ون ٹو ون زوم کلاسز کی سہولت دستیاب ہے۔' }
        ]
    };

    const list = eduDb[categoryKey] || [
        { id: 0, name: 'ٹیزرو تصدیق شدہ ٹیوٹر', provider: 'ایجوکیشن پینل', fee: 'Rs. 4,000', rating: '4.7', desc: 'ٹیزرو بورڈ سے تصدیق شدہ اساتذہ کا ابتدائی تعلیمی سیشن۔' }
    ];

    return `
    <main class="p-4 space-y-4 select-none pb-24 text-right">
        <div class="flex items-center justify-between border-b border-gray-100 pb-2">
            <button onclick="window.loadEduTab('home')" class="p-1.5 bg-gray-100 text-gray-700 rounded-lg active:scale-90 transition-transform">
                <span class="material-icons text-lg block">arrow_forward</span>
            </button>
            <h2 class="text-xs font-black text-gray-900 text-center">${categoryName}</h2>
            <div class="w-8"></div>
        </div>

        <div class="space-y-3">
            ${list.map(item => `
                <div class="border border-gray-200 rounded-xl p-3 bg-white flex flex-col justify-between gap-2">
                    <div class="flex items-center justify-between gap-2">
                        <button onclick="window.triggerEduCheckout('${item.name}', '${item.fee}')" class="bg-[#1E1B4B] hover:bg-indigo-700 text-white font-black text-[8.5px] px-3 py-2 rounded-lg active:scale-95 transition-all shrink-0">داخلہ لیں</button>
                        <div class="text-right min-w-0 flex-grow">
                            <div class="flex items-center justify-end gap-1.5">
                                <span class="text-[7.5px] font-black text-amber-600 bg-amber-50 px-1 rounded border border-amber-200/40">${item.rating} ★</span>
                                <h4 class="text-[10.5px] font-black text-gray-900">${item.name}</h4>
                            </div>
                            <p class="text-[8px] font-bold text-gray-400 mt-0.5">${item.provider}</p>
                        </div>
                    </div>
                    <p class="text-[8.5px] font-bold text-gray-600 text-right leading-relaxed border-t border-gray-50 pt-2">${item.desc}</p>
                    <div class="flex justify-between items-center bg-gray-50 px-2 py-1 rounded-md mt-1">
                        <span class="text-[9px] font-mono font-black text-indigo-700">${item.fee}</span>
                        <span class="text-[7.5px] font-black text-green-600">✓ ایل ایم ایس لاگ ان لائیو</span>
                    </div>
                </div>
            `).join('')}
        </div>
    </main>
    `;
};

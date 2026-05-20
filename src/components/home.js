export const renderEducationHome = () => {
    return `
    <main class="p-4 space-y-4 select-none pb-24 text-right">
        
        <div class="bg-[#1E1B4B] text-white p-3 rounded-xl border border-indigo-900 shadow-md">
            <p class="text-[9px] font-black text-center tracking-wide">⚡ ٹیزرو اسکولنگ اسکیم: بینک والٹ سے فیس ادائیگی پر 5% فوری کیش بیک ایکٹو! ⚡</p>
        </div>

        <div class="space-y-2">
            <h3 class="text-[9px] font-black text-gray-400 uppercase tracking-wider px-0.5">تعلیمی خدمات (Education Services)</h3>
            <div class="grid grid-cols-2 gap-2.5">
                <div onclick="window.loadEduCategory('skills', 'آئی ٹی اور ڈیجیٹل اسکلز کورسز')" class="border border-gray-200 p-3 rounded-xl bg-white flex items-center justify-between gap-2 cursor-pointer hover:border-gray-300 active:scale-98 transition-all">
                    <div>
                        <span class="text-[10px] font-black text-gray-900 block">آن لائن کورسز</span>
                        <span class="text-[7.5px] font-bold text-gray-400 block mt-0.5">کوڈنگ، گرافکس، مارکیٹنگ</span>
                    </div>
                    <span class="material-icons text-2xl text-indigo-600">laptop_mac</span>
                </div>
                <div onclick="window.loadEduCategory('tutors', 'ہوم و آن لائن ٹیوٹرز نیٹ ورک')" class="border border-gray-200 p-3 rounded-xl bg-white flex items-center justify-between gap-2 cursor-pointer hover:border-gray-300 active:scale-98 transition-all">
                    <div>
                        <span class="text-[10px] font-black text-gray-900 block">ٹیوٹر بکنگ</span>
                        <span class="text-[7.5px] font-bold text-gray-400 block mt-0.5">میٹرک، ایف ایس سی، او لیول</span>
                    </div>
                    <span class="material-icons text-2xl text-indigo-600">school</span>
                </div>
            </div>
        </div>

        <div class="space-y-2">
            <h3 class="text-[9px] font-black text-gray-400 uppercase tracking-wider px-0.5">فوری فیس ادائیگی (Instant Fee Challan)</h3>
            <div class="space-y-2">
                <div class="border border-gray-200 rounded-xl p-3 bg-white flex items-center justify-between gap-3">
                    <button onclick="alert('📑 فیس چالان لوڈ ہو رہا ہے...')" class="bg-[#0A192F] text-white font-black text-[8.5px] px-3 py-1.5 rounded-lg active:scale-95 transition-transform shrink-0">فیس بھریں</button>
                    <div class="text-right min-w-0">
                        <h4 class="text-[10.5px] font-black text-gray-900">اسکول و کالج فیس چالان</h4>
                        <p class="text-[8px] font-bold text-gray-400 mt-0.5">پنجاب گروپ، ایجوکیٹرز، اور الائیڈ اسکولز لائیو</p>
                        <span class="text-[8px] font-black text-green-600 bg-green-50 px-1 py-0.5 rounded inline-block mt-1">✓ ڈائریکٹ بینک لنک</span>
                    </div>
                </div>
            </div>
        </div>
    </main>
    `;
};

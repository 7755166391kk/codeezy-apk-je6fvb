/**
 * Main Application Logic for Damascus Motors Website
 */
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (window.lucide) {
        lucide.createIcons();
    }

    // Set Footer Year
    document.getElementById('year-span').textContent = new Date().getFullYear();

    // DOM Elements
    const carsGrid = document.getElementById('cars-grid');
    const emptyState = document.getElementById('empty-state');
    const searchInput = document.getElementById('search-input');
    const brandFilter = document.getElementById('brand-filter');
    const typeFilter = document.getElementById('type-filter');
    const conditionFilter = document.getElementById('condition-filter');
    const sortFilter = document.getElementById('sort-filter');
    const resultsCount = document.getElementById('results-count');
    const resetFiltersBtn = document.getElementById('reset-filters-btn');
    const clearSearchBtn = document.getElementById('clear-search-btn');
    const bookingCarSelect = document.getElementById('booking-car-select');
    const statTotalCars = document.getElementById('stat-total-cars');

    // Modals & Panels
    const carModal = document.getElementById('car-modal');
    const modalContent = document.getElementById('modal-content');
    const closeModalBtn = document.getElementById('close-modal-btn');

    const adminModal = document.getElementById('admin-modal');
    const adminPanelBtn = document.getElementById('admin-panel-btn');
    const mobileAdminBtn = document.getElementById('mobile-admin-btn');
    const footerAdminBtn = document.getElementById('footer-admin-btn');
    const closeAdminBtn = document.getElementById('close-admin-btn');
    const tabBookingsBtn = document.getElementById('tab-bookings-btn');
    const tabCarsBtn = document.getElementById('tab-cars-btn');
    const adminTabBookings = document.getElementById('admin-tab-bookings');
    const adminTabCars = document.getElementById('admin-tab-cars');
    const bookingsListContainer = document.getElementById('bookings-list-container');
    const bookingsCountBadge = document.getElementById('bookings-count-badge');
    const clearAllBookingsBtn = document.getElementById('clear-all-bookings-btn');

    // Navigation Mobile Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuBtn?.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });

    // Helper: Format Currency SYP & USD
    function formatUSD(amount) {
        return '$' + amount.toLocaleString('en-US');
    }

    function formatSYP(usdAmount) {
        const syp = usdAmount * SYP_RATE;
        if (syp >= 1000000000) {
            return (syp / 1000000000).toFixed(2) + ' مليار ل.س';
        }
        return (syp / 1000000).toFixed(0) + ' مليون ل.س';
    }

    // Toast Notification System
    function showToast(message, type = 'success') {
        const toastContainer = document.getElementById('toast-container');
        const toast = document.createElement('div');
        
        const bgColor = type === 'success' ? 'bg-slate-900 border-amber-500/80 text-white' : 'bg-rose-950 border-rose-600 text-white';
        const iconName = type === 'success' ? 'check-circle' : 'alert-triangle';

        toast.className = `pointer-events-auto flex items-center gap-3 px-5 py-3.5 rounded-2xl border ${bgColor} shadow-2xl text-sm font-medium animate-fade-in transition-all`;
        toast.innerHTML = `
            <i data-lucide="${iconName}" class="w-5 h-5 text-amber-400 shrink-0"></i>
            <span>${message}</span>
        `;

        toastContainer.appendChild(toast);
        if (window.lucide) lucide.createIcons();

        setTimeout(() => {
            toast.classList.add('opacity-0', 'translate-y-2');
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

    // Populate Booking Dropdown
    function updateBookingDropdown(cars) {
        bookingCarSelect.innerHTML = '<option value="" disabled selected>اختر السيارة من القائمة...</option>';
        cars.forEach(car => {
            const opt = document.createElement('option');
            opt.value = car.name;
            opt.textContent = `${car.name} - (${formatUSD(car.priceUsd)})`;
            bookingCarSelect.appendChild(opt);
        });
    }

    // Render Car Cards Grid
    function renderCars() {
        const cars = DataStore.getCars();
        statTotalCars.textContent = `+${cars.length}`;
        updateBookingDropdown(cars);

        const query = searchInput.value.trim().toLowerCase();
        const selectedBrand = brandFilter.value;
        const selectedType = typeFilter.value;
        const selectedCondition = conditionFilter.value;
        const selectedSort = sortFilter.value;

        // Filter Logic
        let filtered = cars.filter(car => {
            const matchQuery = car.name.toLowerCase().includes(query) || 
                               car.brand.toLowerCase().includes(query) || 
                               car.engine.toLowerCase().includes(query);
            
            const matchBrand = selectedBrand === 'ALL' || car.brand === selectedBrand;
            const matchType = selectedType === 'ALL' || car.type === selectedType;
            const matchCondition = selectedCondition === 'ALL' || car.condition === selectedCondition;

            return matchQuery && matchBrand && matchType && matchCondition;
        });

        // Sorting Logic
        if (selectedSort === 'price-asc') {
            filtered.sort((a, b) => a.priceUsd - b.priceUsd);
        } else if (selectedSort === 'price-desc') {
            filtered.sort((a, b) => b.priceUsd - a.priceUsd);
        } else if (selectedSort === 'year-desc') {
            filtered.sort((a, b) => b.year - a.year);
        }

        // Render Count
        resultsCount.textContent = `تم العثور على (${filtered.length}) سيارة`;

        if (filtered.length === 0) {
            carsGrid.classList.add('hidden');
            emptyState.classList.remove('hidden');
            return;
        }

        carsGrid.classList.remove('hidden');
        emptyState.classList.add('hidden');
        carsGrid.innerHTML = '';

        filtered.forEach(car => {
            const card = document.createElement('div');
            card.className = 'bg-darkcard border border-slate-800 rounded-3xl overflow-hidden flex flex-col car-card-hover group relative';

            const conditionBadge = car.condition === 'NEW' 
                ? `<span class="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-3 py-1 rounded-full text-xs font-bold">جديدة 0 كم</span>`
                : `<span class="bg-amber-500/20 text-amber-400 border border-amber-500/40 px-3 py-1 rounded-full text-xs font-bold">مستعملة زيرو</span>`;

            card.innerHTML = `
                <!-- Image Box -->
                <div class="relative h-60 overflow-hidden bg-slate-900">
                    <img src="${car.image}" alt="${car.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    <div class="absolute inset-0 bg-gradient-to-t from-darkcard via-transparent to-transparent opacity-80"></div>
                    
                    <div class="absolute top-4 right-4 flex items-center gap-2">
                        ${conditionBadge}
                    </div>

                    <div class="absolute bottom-3 right-4 left-4 flex items-center justify-between text-xs text-slate-300 font-medium">
                        <span class="bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700/60">${car.brand}</span>
                        <span class="bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700/60">${car.year}</span>
                    </div>
                </div>

                <!-- Content -->
                <div class="p-6 flex-grow flex flex-col justify-between space-y-4">
                    <div>
                        <h3 class="text-xl font-black text-white group-hover:text-amber-400 transition-colors line-clamp-1 mb-2">${car.name}</h3>
                        
                        <!-- Specs Highlights -->
                        <div class="grid grid-cols-2 gap-2 text-xs text-slate-400 mb-4 bg-slate-900/60 p-3 rounded-xl border border-slate-800/80">
                            <div class="flex items-center gap-1.5">
                                <i data-lucide="gauge" class="w-3.5 h-3.5 text-amber-400"></i>
                                <span class="truncate">${car.mileage}</span>
                            </div>
                            <div class="flex items-center gap-1.5">
                                <i data-lucide="zap" class="w-3.5 h-3.5 text-amber-400"></i>
                                <span class="truncate">${car.engine.split('-')[0] || car.engine}</span>
                            </div>
                        </div>

                        <!-- Pricing -->
                        <div class="flex items-baseline justify-between border-t border-slate-800/80 pt-3">
                            <div>
                                <span class="text-xs text-slate-400 block">السعر المطلوب:</span>
                                <span class="text-2xl font-black text-amber-400">${formatUSD(car.priceUsd)}</span>
                            </div>
                            <div class="text-left">
                                <span class="text-[11px] text-slate-400 block">التقريب بالليرة:</span>
                                <span class="text-xs font-bold text-slate-300">${formatSYP(car.priceUsd)}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Action Buttons -->
                    <div class="grid grid-cols-2 gap-3 pt-2">
                        <button class="view-details-btn px-3 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all flex items-center justify-center gap-1.5" data-id="${car.id}">
                            <i data-lucide="eye" class="w-4 h-4"></i>
                            <span>التفاصيل</span>
                        </button>
                        <button class="book-this-car-btn px-3 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black transition-all flex items-center justify-center gap-1.5" data-id="${car.id}" data-name="${car.name}">
                            <i data-lucide="key" class="w-4 h-4"></i>
                            <span>حجز تجربة</span>
                        </button>
                    </div>
                </div>
            `;

            carsGrid.appendChild(card);
        });

        if (window.lucide) lucide.createIcons();

        // Attach Card Button Handlers
        document.querySelectorAll('.view-details-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const carId = e.currentTarget.getAttribute('data-id');
                openCarModal(carId);
            });
        });

        document.querySelectorAll('.book-this-car-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const carName = e.currentTarget.getAttribute('data-name');
                bookingCarSelect.value = carName;
                document.getElementById('test-drive').scrollIntoView({ behavior: 'smooth' });
                showToast(`تم تحديد ${carName} في نموذج تجربة القيادة`);
            });
        });
    }

    // Car Detailed Modal Viewer
    function openCarModal(id) {
        const cars = DataStore.getCars();
        const car = cars.find(c => c.id === id);
        if (!car) return;

        modalContent.innerHTML = `
            <div class="relative h-72 sm:h-96 overflow-hidden bg-slate-950">
                <img src="${car.image}" alt="${car.name}" class="w-full h-full object-cover">
                <div class="absolute inset-0 bg-gradient-to-t from-darkcard via-darkcard/20 to-transparent"></div>
                <div class="absolute bottom-6 right-6 left-6">
                    <span class="inline-block px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold mb-2">${car.brand} - ${car.year}</span>
                    <h2 class="text-2xl sm:text-4xl font-black text-white">${car.name}</h2>
                </div>
            </div>

            <div class="p-6 sm:p-8 space-y-6">
                <!-- Price Tag & CTA -->
                <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
                    <div>
                        <div class="text-xs text-slate-400">سعر السيارة السوري والدولي</div>
                        <div class="flex items-baseline gap-3">
                            <span class="text-3xl font-black text-amber-400">${formatUSD(car.priceUsd)}</span>
                            <span class="text-sm font-bold text-slate-300">≈ ${formatSYP(car.priceUsd)}</span>
                        </div>
                    </div>
                    <button class="modal-book-btn px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black text-sm flex items-center gap-2 transition-all">
                        <i data-lucide="calendar" class="w-4 h-4"></i>
                        <span>طلب تجربة قيادة لهذه السيارة</span>
                    </button>
                </div>

                <!-- Description -->
                <div>
                    <h4 class="text-sm font-bold text-slate-300 mb-2">الوصف والنظرة العامة:</h4>
                    <p class="text-slate-300 text-sm leading-relaxed">${car.description}</p>
                </div>

                <!-- Spec Grid -->
                <div>
                    <h4 class="text-sm font-bold text-slate-300 mb-3">المواصفات الفنية التفصيلية:</h4>
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                        <div class="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                            <span class="text-slate-500 block mb-1">المحرك والقوة</span>
                            <span class="text-white font-semibold">${car.engine}</span>
                        </div>
                        <div class="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                            <span class="text-slate-500 block mb-1">ناقل الحركة</span>
                            <span class="text-white font-semibold">${car.transmission || 'أوتوماتيك'}</span>
                        </div>
                        <div class="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                            <span class="text-slate-500 block mb-1">المسافة المقطوعة</span>
                            <span class="text-white font-semibold">${car.mileage}</span>
                        </div>
                        <div class="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                            <span class="text-slate-500 block mb-1">نوع الوقود</span>
                            <span class="text-white font-semibold">${car.fuel || 'بنزين'}</span>
                        </div>
                        <div class="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                            <span class="text-slate-500 block mb-1">اللون الخارجي</span>
                            <span class="text-white font-semibold">${car.color || 'أسود'}</span>
                        </div>
                        <div class="p-3 bg-slate-900/80 rounded-xl border border-slate-800">
                            <span class="text-slate-500 block mb-1">حالة الترخيص والجمارك</span>
                            <span class="text-emerald-400 font-semibold">مترخصة ومجمركة بالكامل</span>
                        </div>
                    </div>
                </div>

                <!-- Features list -->
                ${car.features ? `
                <div>
                    <h4 class="text-sm font-bold text-slate-300 mb-2">مميزات وتجهيزات إضافية:</h4>
                    <div class="flex flex-wrap gap-2">
                        ${car.features.map(f => `<span class="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs border border-slate-700/60">${f}</span>`).join('')}
                    </div>
                </div>
                ` : ''}
            </div>
        `;

        carModal.classList.remove('hidden');
        if (window.lucide) lucide.createIcons();

        // Attach event to modal internal booking btn
        const modalBookBtn = modalContent.querySelector('.modal-book-btn');
        modalBookBtn?.addEventListener('click', () => {
            carModal.classList.add('hidden');
            bookingCarSelect.value = car.name;
            document.getElementById('test-drive').scrollIntoView({ behavior: 'smooth' });
        });
    }

    closeModalBtn?.addEventListener('click', () => {
        carModal.classList.add('hidden');
    });

    carModal?.addEventListener('click', (e) => {
        if (e.target === carModal) carModal.classList.add('hidden');
    });

    // Test Drive Form Submission
    const bookingForm = document.getElementById('booking-form');
    bookingForm?.addEventListener('submit', (e) => {
        e.preventDefault();

        const selectedCar = bookingCarSelect.value;
        const name = document.getElementById('booking-name').value.trim();
        const phone = document.getElementById('booking-phone').value.trim();
        const date = document.getElementById('booking-date').value;
        const time = document.getElementById('booking-time').value;
        const notes = document.getElementById('booking-notes').value.trim();

        if (!selectedCar || !name || !phone || !date || !time) {
            showToast('يرجى ملء كافة الحقول المطلوبة', 'error');
            return;
        }

        const newBooking = {
            id: 'BK-' + Date.now().toString().slice(-6),
            carName: selectedCar,
            customerName: name,
            phone: phone,
            date: date,
            time: time,
            notes: notes,
            createdAt: new Date().toLocaleDateString('ar-SY') + ' - ' + new Date().toLocaleTimeString('ar-SY', {hour: '2-digit', minute:'2-digit'})
        };

        DataStore.addBooking(newBooking);
        bookingForm.reset();

        showToast(`تم استلام طلب حجز قيادة (${selectedCar}) بنجاح! كود الحجز: ${newBooking.id}`);
    });

    // Admin Dashboard Handlers
    function openAdminPanel() {
        renderAdminBookings();
        adminModal.classList.remove('hidden');
    }

    [adminPanelBtn, mobileAdminBtn, footerAdminBtn].forEach(btn => {
        btn?.addEventListener('click', openAdminPanel);
    });

    closeAdminBtn?.addEventListener('click', () => {
        adminModal.classList.add('hidden');
    });

    adminModal?.addEventListener('click', (e) => {
        if (e.target === adminModal) adminModal.classList.add('hidden');
    });

    // Admin Tabs Switching
    tabBookingsBtn?.addEventListener('click', () => {
        tabBookingsBtn.className = 'px-4 py-2 border-b-2 border-amber-500 text-amber-400 font-bold text-sm flex items-center gap-2';
        tabCarsBtn.className = 'px-4 py-2 border-b-2 border-transparent text-slate-400 hover:text-slate-200 font-bold text-sm flex items-center gap-2';
        adminTabBookings.classList.remove('hidden');
        adminTabCars.classList.add('hidden');
    });

    tabCarsBtn?.addEventListener('click', () => {
        tabCarsBtn.className = 'px-4 py-2 border-b-2 border-amber-500 text-amber-400 font-bold text-sm flex items-center gap-2';
        tabBookingsBtn.className = 'px-4 py-2 border-b-2 border-transparent text-slate-400 hover:text-slate-200 font-bold text-sm flex items-center gap-2';
        adminTabCars.classList.remove('hidden');
        adminTabBookings.classList.add('hidden');
    });

    // Render Admin Bookings List
    function renderAdminBookings() {
        const bookings = DataStore.getBookings();
        bookingsCountBadge.textContent = bookings.length;

        if (bookings.length === 0) {
            bookingsListContainer.innerHTML = `
                <div class="text-center py-10 text-slate-500 text-sm">
                    لا يوجد أي حجز جديد مسجل حالياً.
                </div>
            `;
            return;
        }

        bookingsListContainer.innerHTML = '';
        bookings.forEach(b => {
            const item = document.createElement('div');
            item.className = 'bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs';

            item.innerHTML = `
                <div class="space-y-1">
                    <div class="flex items-center gap-2">
                        <span class="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-mono font-bold">${b.id}</span>
                        <span class="font-bold text-white text-sm">${b.customerName}</span>
                    </div>
                    <div class="text-slate-300 font-medium">السيارات: <span class="text-amber-400 font-bold">${b.carName}</span></div>
                    <div class="text-slate-400">الموعد: <span class="text-slate-200 font-semibold">${b.date} (${b.time})</span> | الهاتف: <span dir="ltr" class="text-slate-200 font-semibold">${b.phone}</span></div>
                    ${b.notes ? `<div class="text-slate-500 italic">ملاحظات: "${b.notes}"</div>` : ''}
                </div>
                <div class="flex items-center gap-2 shrink-0">
                    <a href="https://wa.me/${b.phone.replace(/[^0-9]/g, '')}" target="_blank" class="px-3 py-1.5 rounded-lg bg-emerald-600/30 text-emerald-400 hover:bg-emerald-600 hover:text-white transition-colors">واتساب</a>
                    <button class="delete-booking-btn px-2.5 py-1.5 rounded-lg bg-rose-950/60 text-rose-400 hover:bg-rose-900 transition-colors" data-id="${b.id}">حذف</button>
                </div>
            `;

            bookingsListContainer.appendChild(item);
        });

        // Attach Delete Handler
        document.querySelectorAll('.delete-booking-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                DataStore.deleteBooking(id);
                renderAdminBookings();
                showToast('تم حذف الحجز بنجاح');
            });
        });
    }

    clearAllBookingsBtn?.addEventListener('click', () => {
        if (confirm('هل أنت تأكد من مسح جميع الحجوزات؟')) {
            DataStore.clearBookings();
            renderAdminBookings();
            showToast('تم مسح كافة الحجوزات');
        }
    });

    // Handle Add Car Form Submit
    const addCarForm = document.getElementById('add-car-form');
    addCarForm?.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('car-name').value.trim();
        const brand = document.getElementById('car-brand').value;
        const priceUsd = parseFloat(document.getElementById('car-price').value);
        const year = parseInt(document.getElementById('car-year').value);
        const type = document.getElementById('car-type').value;
        const condition = document.getElementById('car-condition').value;
        const mileage = document.getElementById('car-mileage').value.trim() || '0 كم';
        const engine = document.getElementById('car-engine').value.trim() || 'محرك سعة عالية';
        const image = document.getElementById('car-image').value.trim() || 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=1200&q=80';
        const description = document.getElementById('car-description').value.trim() || 'سيارة ممتازة ومفحوصة بالكامل جاهزة للتسليم المباشر في دمشق.';

        const newCar = {
            id: 'car-' + Date.now(),
            name,
            brand,
            type,
            condition,
            year,
            priceUsd,
            mileage,
            engine,
            image,
            description,
            features: ["فحص فني شامل", "تسليم فورى", "ضمان الصيانة"]
        };

        DataStore.addCar(newCar);
        addCarForm.reset();
        renderCars();
        showToast(`تمت إضافة ${name} إلى القائمة بنجاح!`);
        adminModal.classList.add('hidden');
    });

    // Event Listeners for Filtering
    [searchInput, brandFilter, typeFilter, conditionFilter, sortFilter].forEach(el => {
        el?.addEventListener('change', renderCars);
        el?.addEventListener('keyup', renderCars);
    });

    resetFiltersBtn?.addEventListener('click', () => {
        searchInput.value = '';
        brandFilter.value = 'ALL';
        typeFilter.value = 'ALL';
        conditionFilter.value = 'ALL';
        sortFilter.value = 'default';
        renderCars();
    });

    clearSearchBtn?.addEventListener('click', () => {
        resetFiltersBtn.click();
    });

    // Initial Render
    renderCars();
});

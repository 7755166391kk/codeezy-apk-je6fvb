/**
 * Initial sample cars data for Damascus Showroom
 * USD exchange rate reference for SYP conversion in Damascus market: ~ 1 USD = 14,800 SYP
 */
const SYP_RATE = 14800;

const initialCarsData = [
    {
        id: "car-001",
        name: "مرسيدس بنز G63 AMG 2024",
        brand: "Mercedes-Benz",
        type: "SUV",
        condition: "NEW",
        year: 2024,
        priceUsd: 215000,
        mileage: "0 كم (جديد بالكرتونة)",
        engine: "4.0L V8 Biturbo - 585 حصان",
        transmission: "أوتوماتيك 9 سرعات AMG SPEEDSHIFT",
        fuel: "بنزين",
        color: "أسود مات (Black Edition)",
        image: "https://images.unsplash.com/photo-1520050206274-a1ae44613e6d?w=1200&q=80",
        description: "نسخة AMG Night Package حصرية جاهزة للتسليم في دمشق. كراسي جلد نابا، شاشات خلفية، نظام صوتي Burmester 3D، فتحة سقف، ونظام كتم العادم التفاعلي.",
        features: ["نظام دفع رباعي 4MATIC", "كاميرات 360 درجة", "مقاعد مساج وتدفئة", "رادار وتنبيه مسار", "جنوط AMG قياس 22 انش"]
    },
    {
        id: "car-002",
        name: "بي إم دبليو الفئة السابعة 750i xDrive",
        brand: "BMW",
        type: "Sedan",
        condition: "NEW",
        year: 2023,
        priceUsd: 145000,
        mileage: "0 كم",
        engine: "4.4L TwinPower Turbo V8 - 536 حصان",
        transmission: "أوتوماتيك 8 سرعات Steptronic",
        fuel: "بنزين / هجين خفيف",
        color: "رمادي كربوني ميتاليك",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&q=80",
        description: "سيدان الفخامة الألمانية المطلقة مع شاشة سينمائية خلفية Theatre Screen قياس 31 إنش وباب كهربائي فتح وإغلاق ذاتي.",
        features: ["شاشة سينما خلفية 8K", "إضاءة كريستال Swarovski", "نظام قيادة ذاتية جزئي", "أنظمة تعليق هوائي متكيف"]
    },
    {
        id: "car-003",
        name: "رانج روفر أوتوبيوجرافي 2023 P530",
        brand: "Land Rover",
        type: "SUV",
        condition: "NEW",
        year: 2023,
        priceUsd: 190000,
        mileage: "2,500 كم (بحالة الزيرو)",
        engine: "4.4L V8 Twin Turbo - 523 حصان",
        transmission: "أوتوماتيك 8 سرعات ZF",
        fuel: "بنزين",
        color: "أبيض لؤلؤي / داخلية تان",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&q=80",
        description: "القمة في الرفاهية والقدرة على كافة الطرقات. مواصفات خليجية مطابقة للمواصفات السورية مع نظام تبريد وتدفئة متطور.",
        features: ["توجيه بالعجلات الأربعة", "سقف بانورامي متحرك", "ثلاجة مدمجة بالكونسول", "نظام هيدروليك بارتفاع متحرك"]
    },
    {
        id: "car-004",
        name: "تويوتا لاندكروزر VXR V6 Twin Turbo 2024",
        brand: "Toyota",
        type: "SUV",
        condition: "NEW",
        year: 2024,
        priceUsd: 118000,
        mileage: "0 كم",
        engine: "3.5L Twin-Turbo V6 - 409 حصان",
        transmission: "أوتوماتيك 10 سرعات",
        fuel: "بنزين",
        color: "أسود ملكي",
        image: "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?w=1200&q=80",
        description: "السيارة الأكثر طلباً واعتمادية في سوريا. قوة وجاهزية تامة للسفر والرحلات مع فتحة سقف، شاشات ونظام صوتی JBL.",
        features: ["دفع رباعي مستمر Crawl Control", "ثلاجة مركزية", "مقاعد جلد فاخر مع تبريد", "تشغيل عن بعد"]
    },
    {
        id: "car-005",
        name: "أودي RS6 أڤانت Performance 2023",
        brand: "Audi",
        type: "Coupe",
        condition: "USED",
        year: 2023,
        priceUsd: 138000,
        mileage: "12,000 كم",
        engine: "4.0L V8 TFSI Twin-Turbo - 621 حصان",
        transmission: "أوتوماتيك 8 سرعات Tiptronic",
        fuel: "بنزين",
        color: "أزرق نوجارو (Nogaro Blue)",
        image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=1200&q=80",
        description: "سيارة التسارع العائلي الخارق. تسارع من 0 إلى 100 كم/س خلال 3.4 ثانية مع طقم فرامل كربون سيراميك وكفالة شاملة.",
        features: ["فرامل كربون سيراميك", "نظام صوتي Bang & Olufsen 3D", "نظام Quattro الرياضي", "عادم RS سبورت"]
    },
    {
        id: "car-006",
        name: "بورشه كايين كوانتوم S 2022",
        brand: "Porsche",
        type: "SUV",
        condition: "USED",
        year: 2022,
        priceUsd: 105000,
        mileage: "18,500 كم",
        engine: "2.9L V6 Twin-Turbo - 434 حصان",
        transmission: "أوتوماتيك 8 سرعات PDK",
        fuel: "بنزين",
        color: "فضي ميتاليك",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80",
        description: "رياضية أنيقة بحالة ممتازة جداً بدون صباغ، صيانة كاملة لدى مراكز التوكيل، مقاعد سبورت 18 حركة.",
        features: ["حزمة Sport Chrono Package", "سقف بانوراما", "شاشة ملاحة ثلاثية الأبعاد", "جنوط GTS قياس 21"]
    },
    {
        id: "car-007",
        name: "هيونداي توسان 2023 Turbo AWD",
        brand: "Hyundai",
        type: "SUV",
        condition: "USED",
        year: 2023,
        priceUsd: 34500,
        mileage: "14,000 كم",
        engine: "1.6L GDI Turbo - 180 حصان",
        transmission: "أوتوماتيك 7 سرعات دبل كلتش",
        fuel: "بنزين",
        color: "رمادي زيتوني",
        image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=1200&q=80",
        description: "اقتصادية وعملية جداً للمدينة والسفر، مواصفات كاملة رقم 1، بانوراما، بصرية، كراسي جلد وشاحن لاسلكي.",
        features: ["بانوراما كاملة", "شاشة ديجيتال بالكامل", "كاميرا خلفية وحساسات", "توفير ممتاز للوقود"]
    }
];

// LocalStorage Persistence Wrapper
const DataStore = {
    getCars: function() {
        const stored = localStorage.getItem('damascus_motors_cars');
        if (!stored) {
            localStorage.setItem('damascus_motors_cars', JSON.stringify(initialCarsData));
            return initialCarsData;
        }
        try {
            return JSON.parse(stored);
        } catch(e) {
            return initialCarsData;
        }
    },
    saveCars: function(cars) {
        localStorage.setItem('damascus_motors_cars', JSON.stringify(cars));
    },
    addCar: function(newCar) {
        const cars = this.getCars();
        cars.unshift(newCar);
        this.saveCars(cars);
    },
    deleteCar: function(id) {
        let cars = this.getCars();
        cars = cars.filter(c => c.id !== id);
        this.saveCars(cars);
    },
    
    // Bookings Store
    getBookings: function() {
        const stored = localStorage.getItem('damascus_motors_bookings');
        if (!stored) return [];
        try {
            return JSON.parse(stored);
        } catch(e) {
            return [];
        }
    },
    addBooking: function(booking) {
        const bookings = this.getBookings();
        bookings.unshift(booking);
        localStorage.setItem('damascus_motors_bookings', JSON.stringify(bookings));
    },
    deleteBooking: function(id) {
        let bookings = this.getBookings();
        bookings = bookings.filter(b => b.id !== id);
        localStorage.setItem('damascus_motors_bookings', JSON.stringify(bookings));
    },
    clearBookings: function() {
        localStorage.removeItem('damascus_motors_bookings');
    }
};

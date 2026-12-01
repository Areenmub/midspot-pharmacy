// قاعدة بيانات MediSpot v5 الشاملة لجميع صيدليات عمان وأصناف الأدوية والمستحضرات
const ammanPharmacies = [
    { id: 1, name: "صيدلية عبدون النموذجية", district: "عبدون", phone: "06-5921100", hours: "24 ساعة طوال الأسبوع", image: "images/pharmacy_storefront.png" },
    { id: 2, name: "صيدلية تاج الصويفية", district: "الصويفية", phone: "06-5812233", hours: "08:00 ص - 01:00 ليلاً", image: "images/pharmacy_amman_east.png" },
    { id: 3, name: "صيدلية التخصصي الشميساني", district: "الشميساني", phone: "06-5602211", hours: "24 ساعة طوال الأسبوع", image: "images/pharmacy_storefront.png" },
    { id: 4, name: "صيدلية الأردن الكبرى", district: "الجبيهة", phone: "06-5341122", hours: "24 ساعة طوال الأسبوع", image: "images/pharmacy_amman_east.png" },
    { id: 5, name: "صيدلية الجامعة الوطنية", district: "شارع الجامعة", phone: "06-5355000", hours: "08:00 ص - 12:00 منتصف الليل", image: "images/pharmacy_storefront.png" },
    { id: 6, name: "صيدلية الأمل الرقمية", district: "تلاع العلي", phone: "06-5522334", hours: "08:00 ص - 11:30 مساءً", image: "images/pharmacy_amman_east.png" },
    { id: 7, name: "صيدلية خلدا ودابوق الحديثة", district: "خلدا ودابوق", phone: "06-5334455", hours: "08:00 ص - 12:00 منتصف الليل", image: "images/pharmacy_storefront.png" },
    { id: 8, name: "صيدلية مرج الحمام المركزية", district: "مرج الحمام", phone: "06-5712200", hours: "08:30 ص - 11:00 مساءً", image: "images/pharmacy_amman_east.png" },
    { id: 9, name: "صيدلية شفا بدران التخصصية", district: "شفا بدران", phone: "06-5231144", hours: "24 ساعة طوال الأسبوع", image: "images/pharmacy_storefront.png" },
    { id: 10, name: "صيدلية أبو نصير الشاملة", district: "أبو نصير", phone: "06-5235566", hours: "08:00 ص - 11:00 مساءً", image: "images/pharmacy_amman_east.png" },
    { id: 11, name: "صيدلية طبربور الكبرى", district: "طبربور", phone: "06-5051122", hours: "24 ساعة طوال الأسبوع", image: "images/pharmacy_storefront.png" },
    { id: 12, name: "صيدلية سحاب المركزية", district: "سحاب", phone: "06-4023344", hours: "08:00 ص - 11:00 مساءً", image: "images/pharmacy_amman_east.png" },
    { id: 13, name: "صيدلية جبل عمان التاريخية", district: "جبل عمان واللويبدة", phone: "06-4621188", hours: "08:00 ص - 10:00 مساءً", image: "images/pharmacy_storefront.png" },
    { id: 14, name: "صيدلية السلط والضواحي", district: "السلط وضواحي عمان", phone: "05-3551122", hours: "24 ساعة طوال الأسبوع", image: "images/pharmacy_amman_east.png" }
];

let itemsCatalog = [
    // 1. العناية بالبشرة
    { id: 1, name: "سيرافيه غسول مرطب للوجه (CeraVe Hydrating Cleanser)", category: "العناية بالبشرة", active: "حمض الهيالورونيك والسيراميدات 473 مل", price: "16.50 د.أ", pharmacyId: 1, status: "متوفر", image: "images/skincare_cerave.png" },
    { id: 2, name: "لاروش بوزيه واقي شمس (La Roche-Posay Anthelios SPF50+)", category: "العناية بالبشرة", active: "حماية للبشرة الحساسة والجافة", price: "21.00 د.أ", pharmacyId: 3, status: "متوفر", image: "images/skincare_cerave.png" },
    { id: 3, name: "كريم بيبانثين المرطب (Bepanthen Moisturizing Cream)", category: "العناية بالبشرة", active: "ديكسبانثينول لترميم البشرة 50 غم", price: "4.80 د.أ", pharmacyId: 2, status: "متوفر", image: "images/dermatology_cream.png" },
    { id: 4, name: "كريم فيوسيدين المضاد (Fucidin Cream)", category: "العناية بالبشرة", active: "حمض الفيوسيديك لالتهابات الجلد 30 غم", price: "3.25 د.أ", pharmacyId: 4, status: "متوفر", image: "images/dermatology_cream.png" },
    { id: 5, name: "سيتافيل كريم مرطب للبشرة الجافة (Cetaphil Cream)", category: "العناية بالبشرة", active: "ترطيب مكثف بدون عطور 100 غم", price: "12.75 د.أ", pharmacyId: 7, status: "متوفر", image: "images/skincare_cerave.png" },

    // 2. العناية بالشعر والجسم
    { id: 6, name: "شامبو فيتشي ديركوس لتساقط الشعر (Vichy Dercos Shampoo)", category: "العناية بالشعر", active: "أمينيكسيل وفيتامينات مغذية للشعر 200 مل", price: "18.50 د.أ", pharmacyId: 1, status: "متوفر", image: "images/haircare_bodycare.png" },
    { id: 7, name: "بيوديرما لوشن مرطب للجسم (Bioderma Atoderm Lotion)", category: "العناية بالجسم", active: "عناية يومية للبشرة الجافة جداً 500 مل", price: "19.00 د.أ", pharmacyId: 3, status: "متوفر", image: "images/haircare_bodycare.png" },
    { id: 8, name: "شامبو نيزورال القاتل للفطريات والقشرة (Nizoral Shampoo)", category: "العناية بالشعر", active: "كيتوكوكسينول 2% للقشرة المستعصية", price: "7.90 د.أ", pharmacyId: 5, status: "متوفر", image: "images/haircare_bodycare.png" },

    // 3. مسكنات ومضادات التهاب
    { id: 9, name: "بنادول إكسترا (Panadol Extra)", category: "أدوية علاجية", active: "باراسيتامول + كافيين (صداع وألم)", price: "1.85 د.أ", pharmacyId: 4, status: "متوفر", image: "images/panadol_extra.png" },
    { id: 10, name: "بروفينال 400 ملغم (Profinal / Ibuprofen)", category: "أدوية علاجية", active: "إيبوبروفين مضاد للالتهاب والمسكنات", price: "2.10 د.أ", pharmacyId: 2, status: "متوفر", image: "images/profinal_ibuprofen.png" },
    { id: 11, name: "شراب بنادول للأطفال (Panadol Baby & Infant)", category: "أدوية علاجية", active: "مسكن خافض حرارة للأطفال", price: "1.95 د.أ", pharmacyId: 6, status: "متوفر", image: "images/panadol_baby.png" },
    { id: 12, name: "فولتارين إيمولجل (Voltaren Emulgel 100g)", category: "أدوية علاجية", active: "ديكلوفيناك مسكن موضع للعضلات والمفاصل", price: "6.80 د.أ", pharmacyId: 8, status: "متوفر", image: "images/dermatology_cream.png" },

    // 4. أدوية علاجية ومضادات حيوية
    { id: 13, name: "أوجمنتين 1 غرام (Augmentin 1g Tablets)", category: "أدوية علاجية", active: "أمكسيسيلين + حمض الكلافولانيك (مضاد حيوي)", price: "8.40 د.أ", pharmacyId: 5, status: "متوفر", image: "images/augmentin_1g.png" },
    { id: 14, name: "زيثروماكس 500 ملغم (Zithromax 500mg)", category: "أدوية علاجية", active: "أزيثروميسين مضاد حيوي واسع المجال", price: "7.20 د.أ", pharmacyId: 9, status: "متوفر", image: "images/augmentin_1g.png" },

    // 5. أدوية الأمراض المزمنة
    { id: 15, name: "جلوكوفاج 500 ملغم (Glucophage 500mg)", category: "أدوية مزمنة", active: "ميتفورمين لمنظم السكري 50 قرص", price: "3.10 د.أ", pharmacyId: 4, status: "متوفر", image: "images/glucophage_500mg.png" },
    { id: 16, name: "كونكور 5 ملغم (Concor 5mg)", category: "أدوية مزمنة", active: "بيسوبرولول منظم ضغط الدم وضربات القلب", price: "5.20 د.أ", pharmacyId: 3, status: "متوفر", image: "images/concor_5mg.png" },
    { id: 17, name: "أقلام إنسولين لانتوس (Lantus SoloStar Pen)", category: "أدوية مزمنة", active: "إنسولين جلارجين ممتد المفعول للسكري", price: "32.50 د.أ", pharmacyId: 1, status: "متوفر", image: "images/insulin_pen.png" },

    // 6. الجهاز التنفسي والهضمي
    { id: 18, name: "بخاخ فنتولين للربو (Ventolin Inhaler)", category: "أدوية علاجية", active: "سالبوتامول موسع شعب هوائية 200 جرعة", price: "4.60 د.أ", pharmacyId: 3, status: "متوفر", image: "images/ventolin_inhaler.png" },
    { id: 19, name: "نكسيوم 40 ملغم (Nexium 40mg Control)", category: "أدوية علاجية", active: "إيسوميبرازول لعلاج حموضة وقرحة المعدة", price: "11.20 د.أ", pharmacyId: 10, status: "متوفر", image: "images/nexium_stomach.png" },

    // 7. فيتامينات ومكملات
    { id: 20, name: "أوميغا 3 زيت السمك (Omega 3 Fish Oil 1000mg)", category: "فيتامينات ومكملات", active: "أحماض دهنية لصحة القلب والذاكرة", price: "14.50 د.أ", pharmacyId: 11, status: "متوفر", image: "images/omega3_vitamins.png" },
    { id: 21, name: "قطرة عيون توبرادكس (Tobradex Eye Drops)", category: "أدوية علاجية", active: "توبراميسين + ديكساميثازون لالتهاب العين", price: "4.15 د.أ", pharmacyId: 12, status: "متوفر", image: "images/eye_drops.png" }
];

let userBookings = JSON.parse(localStorage.getItem('medispot_bookings') || '[]');

document.addEventListener('DOMContentLoaded', () => {
    renderItems(itemsCatalog);
    renderPharmacies(ammanPharmacies);
    populateSelects();
    setupCategoryPills();
    updateBookingBadge();
});

function updateBookingBadge() {
    const badge = document.getElementById('bookingBadge');
    if (badge) badge.innerText = userBookings.length;
}

function renderItems(list) {
    const grid = document.getElementById('resultsGrid');
    grid.innerHTML = '';

    if (list.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px; color: var(--text-muted);">
                <i class="fa-solid fa-prescription-bottle" style="font-size: 3.5rem; margin-bottom: 15px; color: var(--primary);"></i>
                <h3>عذراً، لم نجد نتائج مطابقة لمفردات البحث</h3>
                <p>تأكد من اختيار المنطقة أو كتابة الاسم بشكل عام، أو أضف الدواء عبر لوحة الصيدلي.</p>
            </div>
        `;
        return;
    }

    list.forEach(item => {
        const pharm = ammanPharmacies.find(p => p.id === item.pharmacyId) || { name: "صيدلية معتمدة بعمان", district: "عمان", phone: "06-5000000" };
        const statusClass = item.status === "متوفر" ? "status-available" : "status-uncertain";

        grid.innerHTML += `
            <div class="card">
                <div class="card-img-wrapper">
                    <img src="${item.image}" alt="${item.name}" class="card-img">
                    <span class="cat-badge">${item.category}</span>
                    <span class="status-badge ${statusClass}">${item.status}</span>
                </div>
                <div class="card-body">
                    <h3 class="card-title">${item.name}</h3>
                    <p class="card-desc"><i class="fa-solid fa-vial"></i> ${item.active}</p>
                    <div class="card-price">${item.price}</div>
                    <div class="pharmacy-tag">
                        <div><strong><i class="fa-solid fa-clinic-medical"></i> ${pharm.name}</strong></div>
                        <div style="color:var(--text-muted); font-size:0.83rem"><i class="fa-solid fa-location-dot"></i> منطقة: ${pharm.district} | <i class="fa-solid fa-phone"></i> ${pharm.phone}</div>
                    </div>
                    <button class="btn-card-reserve" onclick="openReserveModal(${item.id})">
                        <i class="fa-solid fa-calendar-check"></i> حجز باسم المريض الآن
                    </button>
                </div>
            </div>
        `;
    });
}

function renderPharmacies(list) {
    const grid = document.getElementById('pharmaciesGrid');
    grid.innerHTML = '';

    list.forEach(p => {
        grid.innerHTML += `
            <div class="card">
                <div class="card-img-wrapper" style="height:150px">
                    <img src="${p.image}" alt="${p.name}" class="card-img">
                </div>
                <div class="card-body">
                    <h3 class="card-title" style="font-size:1.15rem">${p.name}</h3>
                    <p class="card-desc"><i class="fa-solid fa-map-location-dot"></i> المنطقة: ${p.district}</p>
                    <p style="font-size:0.88rem; margin-bottom:6px"><i class="fa-solid fa-clock"></i> الدوام: ${p.hours}</p>
                    <p style="font-size:0.88rem"><i class="fa-solid fa-phone"></i> الهاتف: ${p.phone}</p>
                    <button class="btn-secondary" style="margin-top:12px; width:100%" onclick="alert('اتصال مباشر بـ ${p.name}: ${p.phone}')">
                        <i class="fa-solid fa-phone"></i> اتصال مباشر بالصيدلية
                    </button>
                </div>
            </div>
        `;
    });
}

function performSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const district = document.getElementById('districtSelect').value;
    const cat = document.getElementById('categorySelect').value;

    const filtered = itemsCatalog.filter(item => {
        const pharm = ammanPharmacies.find(p => p.id === item.pharmacyId);
        const matchName = item.name.toLowerCase().includes(query) || item.active.toLowerCase().includes(query);
        const matchDistrict = (district === 'all') || (pharm && pharm.district === district);
        const matchCat = (cat === 'all') || (item.category === cat);
        return matchName && matchDistrict && matchCat;
    });

    renderItems(filtered);
}

function handleQuickSearch() {
    performSearch();
}

function setupCategoryPills() {
    const btns = document.querySelectorAll('.pill-btn');
    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const cat = btn.getAttribute('data-filter');

            if (cat === 'all') {
                renderItems(itemsCatalog);
            } else {
                const filtered = itemsCatalog.filter(i => i.category.includes(cat));
                renderItems(filtered);
            }
        });
    });
}

// Modal Handling
let selectedMedForRes = null;

function openReserveModal(medId) {
    selectedMedForRes = itemsCatalog.find(i => i.id === medId);
    const pharm = ammanPharmacies.find(p => p.id === selectedMedForRes.pharmacyId);

    document.getElementById('resMedId').value = medId;
    document.getElementById('resMedSummary').innerHTML = `
        <h4 style="color:var(--primary-dark); font-size:1.1rem">${selectedMedForRes.name}</h4>
        <p style="font-size:0.9rem"><strong>الصيدلية:</strong> ${pharm.name} (منطقة ${pharm.district}) - <strong>السعر:</strong> ${selectedMedForRes.price}</p>
    `;
    document.getElementById('reserveModal').style.display = 'flex';
}

function closeReserveModal() {
    document.getElementById('reserveModal').style.display = 'none';
}

let previewRxBase64 = null;
function previewRxImage(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(evt) {
            previewRxBase64 = evt.target.result;
            document.getElementById('rxPreviewContainer').innerHTML = `<img src="${previewRxBase64}">`;
        }
        reader.readAsDataURL(file);
    }
}

function handleConfirmReservation(e) {
    e.preventDefault();
    const name = document.getElementById('patientName').value;
    const age = document.getElementById('patientAge').value;
    const phone = document.getElementById('patientPhone').value;
    const time = document.getElementById('pickupTime').value;
    const notes = document.getElementById('medicalCondition').value;

    const ticketCode = 'MSP-AMN-' + Math.floor(100000 + Math.random() * 900000);
    const pharm = ammanPharmacies.find(p => p.id === selectedMedForRes.pharmacyId);

    const bookingData = {
        code: ticketCode,
        date: new Date().toLocaleString('ar-JO'),
        patientName: name,
        patientAge: age,
        patientPhone: phone,
        pickupTime: time,
        notes: notes,
        medName: selectedMedForRes.name,
        price: selectedMedForRes.price,
        pharmName: pharm.name,
        pharmDistrict: pharm.district,
        pharmPhone: pharm.phone
    };

    userBookings.unshift(bookingData);
    localStorage.setItem('medispot_bookings', JSON.stringify(userBookings));
    updateBookingBadge();

    closeReserveModal();
    showTicket(bookingData);
}

function showTicket(b) {
    const area = document.getElementById('ticketPrintArea');
    area.innerHTML = `
        <i class="fa-solid fa-circle-check" style="font-size:3.5rem; color:var(--success); margin-bottom:10px;"></i>
        <h2 class="ticket-header">تم تأكيد حجزك بنجاح!</h2>
        <p style="color:var(--text-muted)">يرجى إبراز كود الحجز هذا عند زيارة الصيدلية لاستلام دواءك</p>
        <div class="ticket-code">${b.code}</div>
        <div style="text-align:right; font-size:0.95rem; line-height:1.8; background:#F8FAFC; padding:16px; border-radius:10px;">
            <p><strong>اسم المريض:</strong> ${b.patientName} (${b.patientAge})</p>
            <p><strong>الدواء / المستحضر المحجوز:</strong> ${b.medName}</p>
            <p><strong>الصيدلية:</strong> ${b.pharmName} - منطقة ${b.pharmDistrict}</p>
            <p><strong>هاتف الصيدلية:</strong> ${b.pharmPhone}</p>
            <p><strong>وقت الاستلام المحدد:</strong> ${b.pickupTime}</p>
            <p><strong>الحالة الصحية / ملاحظات:</strong> ${b.notes || 'لا يوجد'}</p>
        </div>
    `;
    document.getElementById('ticketModal').style.display = 'flex';
}

function closeTicketModal() {
    document.getElementById('ticketModal').style.display = 'none';
}

function openMyBookingsModal() {
    const listDiv = document.getElementById('myBookingsList');
    listDiv.innerHTML = '';

    if (userBookings.length === 0) {
        listDiv.innerHTML = `<p style="text-align:center; padding:30px; color:var(--text-muted)">لا توجد حجوزات سابقة حتى الآن.</p>`;
    } else {
        userBookings.forEach(b => {
            listDiv.innerHTML += `
                <div style="border:1px solid #CBD5E1; padding:16px; border-radius:12px; margin-bottom:12px; background:#FAFAFA">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <strong style="color:var(--primary); font-size:1.1rem">${b.code}</strong>
                        <span style="font-size:0.8rem; color:#64748B">${b.date}</span>
                    </div>
                    <p style="margin-top:6px"><strong>المريض:</strong> ${b.patientName} | <strong>الدواء:</strong> ${b.medName}</p>
                    <p style="font-size:0.88rem; color:var(--text-muted)">الصيدلية: ${b.pharmName} (${b.pharmDistrict}) - استلام: ${b.pickupTime}</p>
                </div>
            `;
        });
    }
    document.getElementById('myBookingsModal').style.display = 'flex';
}

function closeMyBookingsModal() {
    document.getElementById('myBookingsModal').style.display = 'none';
}

function openAdminModal() {
    populateSelects();
    document.getElementById('adminModal').style.display = 'flex';
}

function closeAdminModal() {
    document.getElementById('adminModal').style.display = 'none';
}

function populateSelects() {
    const sel = document.getElementById('newMedPharm');
    if (sel) {
        sel.innerHTML = '';
        ammanPharmacies.forEach(p => {
            sel.innerHTML += `<option value="${p.id}">${p.name} (${p.district})</option>`;
        });
    }
}

function handleAddMedicine(e) {
    e.preventDefault();
    const name = document.getElementById('newMedName').value;
    const cat = document.getElementById('newMedCat').value;
    const active = document.getElementById('newMedActive').value;
    const pharmId = parseInt(document.getElementById('newMedPharm').value);
    const price = document.getElementById('newMedPrice').value;
    const status = document.getElementById('newMedStatus').value;

    const newItem = {
        id: Date.now(),
        name: name,
        category: cat,
        active: active,
        price: price,
        pharmacyId: pharmId,
        status: status,
        image: cat.includes("بشرة") ? "images/skincare_cerave.png" : "images/panadol_extra.png"
    };

    itemsCatalog.unshift(newItem);
    renderItems(itemsCatalog);
    closeAdminModal();
    alert("تم إضافة العنصر بنجاح إلى شبكة المنصة!");
}

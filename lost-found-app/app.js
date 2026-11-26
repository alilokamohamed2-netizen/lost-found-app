// بيانات تجريبية جاهزة للعرض أثناء مناقشة المشروع
let reports = JSON.parse(localStorage.getItem('reports')) || [
    { type: 'lost', name: 'ميدالية مفاتيح سيارة هيونداي', location: 'أمام بوابة الجامعة الرئيسية', desc: 'بها ميدالية جلد سوداء', phone: '01012345678', date: 'اليوم' },
    { type: 'found', name: 'محفظة جلد بني بداخلها بطاقة', location: 'محطة القطار - الرصيف 2', desc: 'تم تسليمها لأمن المحطة', phone: '01198765432', date: 'أمس' }
  ];
  
  function switchTab(tabId, btn) {
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(el => el.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    btn.classList.add('active');
  }
  
  function renderReports() {
    const container = document.getElementById('reportsContainer');
    const search = document.getElementById('searchInput').value.toLowerCase();
    const filter = document.getElementById('filterType').value;
  
    container.innerHTML = '';
    const filtered = reports.filter(r => {
      const matchType = filter === 'all' || r.type === filter;
      const matchText = r.name.toLowerCase().includes(search) || r.location.toLowerCase().includes(search);
      return matchType && matchText;
    });
  
    filtered.forEach(r => {
      const badgeText = r.type === 'lost' ? '🔴 ضاع مني' : '🟢 لقيت حاجة';
      container.innerHTML += `
        <div class="card ${r.type}">
          <span class="badge ${r.type}">${badgeText}</span>
          <h3>${r.name}</h3>
          <p>📍 <strong>المكان:</strong> ${r.location}</p>
          <p>📝 ${r.desc || 'لا يوجد وصف إضافي'}</p>
          <a href="tel:${r.phone}" class="call-btn">📞 تواصل: ${r.phone}</a>
        </div>
      `;
    });
  }
  
  function addReport(e) {
    e.preventDefault();
    const newReport = {
      type: document.getElementById('reportType').value,
      name: document.getElementById('itemName').value,
      location: document.getElementById('itemLocation').value,
      desc: document.getElementById('itemDesc').value,
      phone: document.getElementById('contactPhone').value,
      date: 'الآن'
    };
    reports.unshift(newReport);
    localStorage.setItem('reports', JSON.stringify(reports));
    document.getElementById('reportForm').reset();
    alert('تم نشر البلاغ بنجاح!');
    switchTab('tab-list', document.querySelector('.nav-btn'));
    renderReports();
  }
  
  function generateKeyQR() {
    const name = document.getElementById('qrItemName').value.trim();
    const info = document.getElementById('qrOwnerInfo').value.trim();
    if (!name || !info) return alert('من فضلك أدخل اسم المفتاح/الغرض وبيانات التواصل');
  
    document.getElementById('qrTitle').innerText = 'ميدالية: ' + name;
    const qrContainer = document.getElementById('qrcode');
    qrContainer.innerHTML = '';
    new QRCode(qrContainer, {
      text: `غرض مفقود (${name}) - للتواصل مع المالك: ${info}`,
      width: 180,
      height: 180
    });
    document.getElementById('qrResultBox').style.display = 'block';
  }
  
  renderReports();
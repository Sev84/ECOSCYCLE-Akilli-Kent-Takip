// SMART-DROP Bölüm Üstü Gerçek Ekran Kayıtlı Sesli & Tıklamalı İzle Rehberi
(function () {
  const ACCENT = "#0ea5e9";
  const ITEMS = [{"id": "izle-01", "selector": "#overview", "title": "SMART-DROP Genel Bakış & Sistem Durumu", "badge": "Bölüm 1 · Genel Bakış & Durum", "mp4": "./izle-videolar/izle-01.mp4", "vtt": "./izle-videolar/izle-01.vtt", "steps": ["Akıllı Yağmur Bahçesi ve Biyoreaktör kartlarına tıklayarak alt sistem özetini açın.", "Anlık Sistem Durumu göstergelerinden Firebase canlı bağlantısını kontrol edin.", "Depolama ve biyotutma çalışma durumunu anlık takip edin."]}, {"id": "izle-02", "selector": "#graphs", "title": "Canlı Verimlilik & Sensör Grafikleri", "badge": "Bölüm 2 · Verimlilik & Grafikler", "mp4": "./izle-videolar/izle-02.mp4", "vtt": "./izle-videolar/izle-02.vtt", "steps": ["Firebase üzerinden akan ışık, toprak nemi, sıcaklık ve hava kalitesi verilerini inceleyin.", "Yağmur ve TDS su kalitesi sensör grafiklerini canlı olarak karşılaştırın.", "Sulama ve yağmur suyu geri kazanım verimini takip edin."]}, {"id": "izle-03", "selector": "#weather", "title": "Türkiye Canlı Hava Durumu", "badge": "Bölüm 3 · Canlı Hava Durumu", "mp4": "./izle-videolar/izle-03.mp4", "vtt": "./izle-videolar/izle-03.vtt", "steps": ["Şehir seçerek anlık sıcaklık, nem ve yağış durumunu kontrol edin.", "Yaklaşan yağış verilerini SMART-DROP depo planlamasıyla eşleştirin."]}, {"id": "izle-04", "selector": "#cati-yagmur", "title": "Çatıdan Bahçeye · Yağmur Suyu Hesabı", "badge": "Bölüm 4 · Çatıdan Bahçeye", "mp4": "./izle-videolar/izle-04.mp4", "vtt": "./izle-videolar/izle-04.vtt", "steps": ["Çatı yatay alanını ve dönem yağış miktarını girin.", "Drenaj ve depolama seçenekleriyle bahçeye kazandırılan su hacmini hesaplayın.", "İsterseniz Yeni Sekmede Tam Ekran Aç düğmesiyle tam ekranda inceleyin."]}, {"id": "izle-05", "selector": "#terminal", "title": "Terminal ve Sistem Günlüğü", "badge": "Bölüm 5 · Terminal & Günlük", "mp4": "./izle-videolar/izle-05.mp4", "vtt": "./izle-videolar/izle-05.vtt", "steps": ["Cihazdan ve Firebase veritabanından gelen canlı sensör kayıtlarını izleyin.", "Sistem uyarıları ve bağlantı durumunu kronolojik akıştan doğrulayın."]}];

  function injectStyle() {
    if (document.getElementById('izle-rehber-style')) return;
    const st = document.createElement('style');
    st.id = 'izle-rehber-style';
    st.textContent = `
      .izle-bar { margin: 0 auto 16px auto; max-width: 1180px; padding: 10px 14px; border-radius: 14px; background: rgba(15, 23, 42, 0.92); border: 1.5px solid ${ACCENT}; color: #f8fafc; font-family: system-ui, -apple-system, sans-serif; box-shadow: 0 6px 20px rgba(0,0,0,0.22); }
      .izle-bar-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
      .izle-bar-meta { display: flex; align-items: center; gap: 8px; font-size: 13.5px; font-weight: 600; color: #e2e8f0; }
      .izle-pill { display: inline-block; padding: 3px 9px; border-radius: 999px; background: ${ACCENT}; color: #fff; font-size: 11.5px; font-weight: 700; }
      .izle-btn { appearance: none; border: 0; border-radius: 999px; padding: 8px 16px; background: ${ACCENT}; color: #fff; font-weight: 700; font-size: 13.5px; cursor: pointer; }
      .izle-btn:hover { opacity: 0.92; }
      .izle-drawer { display: none; margin-top: 12px; padding-top: 12px; border-top: 1px solid rgba(148,163,184,0.28); }
      .izle-drawer.open { display: block; }
      .izle-video { width: 100%; max-width: 820px; border-radius: 10px; background: #020617; display: block; margin: 0 auto 10px auto; }
      .izle-steps { margin: 6px auto 0 auto; max-width: 820px; padding-left: 20px; font-size: 13px; line-height: 1.5; color: #cbd5e1; text-align: left; }
    `;
    document.head.appendChild(st);
  }

  function pauseOthers(v) {
    document.querySelectorAll('.izle-video').forEach((x) => { if (x !== v && !x.paused) x.pause(); });
  }

  function createBar(item) {
    const bar = document.createElement('div');
    bar.className = 'izle-bar'; bar.setAttribute('data-izle-id', item.id);
    const head = document.createElement('div'); head.className = 'izle-bar-head';
    const meta = document.createElement('div'); meta.className = 'izle-bar-meta';
    const pill = document.createElement('span'); pill.className = 'izle-pill'; pill.textContent = item.badge;
    const ttl = document.createElement('span'); ttl.textContent = 'Bu bölümde ne yapılır? · Gerçek ekran kayıtlı sesli rehber';
    meta.appendChild(pill); meta.appendChild(ttl);
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'izle-btn'; btn.setAttribute('aria-expanded', 'false'); btn.textContent = '▶ İzle';
    head.appendChild(meta); head.appendChild(btn);

    const drawer = document.createElement('div'); drawer.className = 'izle-drawer';
    const video = document.createElement('video'); video.className = 'izle-video'; video.controls = true; video.playsInline = true; video.preload = 'metadata';
    const src = document.createElement('source'); src.src = item.mp4; src.type = 'video/mp4'; video.appendChild(src);
    const track = document.createElement('track'); track.kind = 'captions'; track.srclang = 'tr'; track.label = 'Türkçe Altyazı'; track.src = item.vtt; track.default = true; video.appendChild(track);
    const ol = document.createElement('ol'); ol.className = 'izle-steps';
    item.steps.forEach((s) => { const li = document.createElement('li'); li.textContent = s; ol.appendChild(li); });
    drawer.appendChild(video); drawer.appendChild(ol);

    btn.addEventListener('click', () => {
      const opening = !drawer.classList.contains('open');
      drawer.classList.toggle('open', opening);
      btn.setAttribute('aria-expanded', String(opening));
      btn.textContent = opening ? '✕ Videoyu Kapat' : '▶ İzle';
      if (opening) { pauseOthers(video); video.play().catch(() => {}); } else { video.pause(); }
    });
    bar.appendChild(head); bar.appendChild(drawer);
    return bar;
  }

  function mount() {
    injectStyle();
    ITEMS.forEach((it) => {
      if (document.querySelector(`[data-izle-id="${it.id}"]`)) return;
      const target = document.querySelector(it.selector);
      if (target) target.insertBefore(createBar(it), target.firstChild);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();

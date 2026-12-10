/* ===== E-Sport Arena - app.js =====
   Isi: data (object & array), fungsi bantu, dan logika per halaman. */

// ---------- DATA (object & array) ----------
const GAMES = [
  { id: 'ml',  nama: 'Mobile Legends', foto: 'mobile legends.jpg',   hadiah: 150000000, slot: 16, pj: 'Nurlan',          harga: 50000 },
  { id: 'ff',  nama: 'Free Fire',      foto: 'free fire.jpg',   hadiah: 100000000, slot: 12, pj: 'Nailaddi Fiyata', harga: 40000 },
  { id: 'pubg',nama: 'PUBG Mobile',    foto: 'pubg mobile.jpg', hadiah: 120000000, slot: 16, pj: 'Jaehyun',         harga: 45000 },
  { id: 'val', nama: 'Valorant',       foto: 'valorant.jpg',  hadiah: 200000000, slot: 8,  pj: 'James',           harga: 75000 }
];
const MATCHES_AWAL = [
  { id: 1, game: 'ml',  tim1: 'RRQ Hoshi',   tim2: 'EVOS Legends', tanggal: '2026-12-20', jam: '13:00', lokasi: 'Arena A', harga: 50000 },
  { id: 2, game: 'ff',  tim1: 'Bigetron',    tim2: 'Rex Regum',    tanggal: '2026-12-20', jam: '16:00', lokasi: 'Arena B', harga: 40000 },
  { id: 3, game: 'pubg',tim1: 'Alter Ego',   tim2: 'Aura Esports', tanggal: '2026-12-21', jam: '13:00', lokasi: 'Arena A', harga: 45000 },
  { id: 4, game: 'val', tim1: 'Paper Rex',   tim2: 'Talon',        tanggal: '2026-12-21', jam: '17:00', lokasi: 'Arena Utama', harga: 75000 },
  { id: 5, game: 'ml',  tim1: 'ONIC',        tim2: 'Geek Fam',     tanggal: '2026-12-22', jam: '14:00', lokasi: 'Arena A', harga: 50000 },
  { id: 6, game: 'ff',  tim1: 'Evos Phoenix',tim2: 'Onic Fire',    tanggal: '2026-12-22', jam: '17:00', lokasi: 'Arena B', harga: 40000 },
  { id: 7, game: 'val', tim1: 'Evos Valor',  tim2: 'Rex Regum',    tanggal: '2026-12-23', jam: '15:00', lokasi: 'Arena Utama', harga: 75000 },
  { id: 8, game: 'pubg',tim1: 'Bigetron PUBG',tim2: 'Todak',       tanggal: '2026-12-23', jam: '18:00', lokasi: 'Arena A', harga: 45000 }
];
const TIM_AWAL = [
  { nama: 'RRQ Hoshi', game: 'ml', kapten: 'Lemon' }, { nama: 'EVOS Legends', game: 'ml', kapten: 'Wannn' },
  { nama: 'Bigetron', game: 'ff', kapten: 'Ryuzen' }, { nama: 'Rex Regum', game: 'ff', kapten: 'Zeyo' },
  { nama: 'Alter Ego', game: 'pubg', kapten: 'Zuxxy' }, { nama: 'Paper Rex', game: 'val', kapten: 'Jinggg' }
];
// Metode pembayaran (nomor di bawah hanya CONTOH, ganti dengan nomor asli)
const METODE = [
  { id: 'bca',     nama: 'BCA',      tipe: 'Transfer Bank', no: '1234567890',   an: 'E-Sport Arena' },
  { id: 'mandiri', nama: 'Mandiri',  tipe: 'Transfer Bank', no: '1300012345678',an: 'E-Sport Arena' },
  { id: 'bri',     nama: 'BRI',      tipe: 'Transfer Bank', no: '001201000123456', an: 'E-Sport Arena' },
  { id: 'bni',     nama: 'BNI',      tipe: 'Transfer Bank', no: '0123456789',   an: 'E-Sport Arena' },
  { id: 'gopay',   nama: 'GoPay',    tipe: 'E-Wallet',      no: '081234567890', an: 'E-Sport Arena' },
  { id: 'ovo',     nama: 'OVO',      tipe: 'E-Wallet',      no: '081234567890', an: 'E-Sport Arena' },
  { id: 'dana',    nama: 'DANA',     tipe: 'E-Wallet',      no: '081234567890', an: 'E-Sport Arena' },
  { id: 'shopee',  nama: 'ShopeePay',tipe: 'E-Wallet',      no: '081234567890', an: 'E-Sport Arena' }
];

// ---------- FUNGSI BANTU ----------
function ambil(kunci) {                       // baca LocalStorage
  try { return JSON.parse(localStorage.getItem(kunci)) || []; } catch (e) { return []; }
}
function simpan(kunci, data) { localStorage.setItem(kunci, JSON.stringify(data)); }
function rupiah(n) { return 'Rp ' + n.toLocaleString('id-ID'); }
function namaGame(id) { return GAMES.find(g => g.id === id).nama; }
function pjGame(id) { return GAMES.find(g => g.id === id).pj; }   // penanggung jawab game
function esc(teks) {                          // cegah HTML injection
  const d = document.createElement('div'); d.textContent = teks; return d.innerHTML;
}
function tglIndo(t) {
  return new Date(t).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}
function semuaTim() { return TIM_AWAL.concat(ambil('tim')); }
// gabungan jadwal bawaan + jadwal otomatis dari tim yang mendaftar
function semuaMatch() { return MATCHES_AWAL.concat(ambil('matchBaru')); }

// Membuat jadwal otomatis saat tim baru mendaftar
function buatMatch(tim) {
  const lawan = semuaTim().filter(t => t.game === tim.game && t.nama !== tim.nama);
  const baru = ambil('matchBaru');
  const n = baru.length;
  const d = new Date(2026, 11, 24 + Math.floor(n / 3));          // 3 pertandingan per hari mulai 24 Des
  const tanggal = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  baru.push({
    id: Date.now(), game: tim.game, tim1: tim.nama,
    tim2: lawan.length > 0 ? lawan[lawan.length - 1].nama : 'Menunggu lawan',
    tanggal: tanggal, jam: ['13:00', '15:00', '17:00'][n % 3], lokasi: 'Arena A',
    harga: GAMES.find(g => g.id === tim.game).harga, baru: true
  });
  simpan('matchBaru', baru);
}

function kartuMatch(m) {
  return `<article class="card match" data-game="${m.game}" data-cari="${(m.tim1 + ' ' + m.tim2).toLowerCase()}">
    <span class="badge">${namaGame(m.game)}</span> ${m.baru ? '<span class="badge">Baru</span>' : ''}
    <div class="vs"><span>${esc(m.tim1)}</span><em>VS</em><span>${esc(m.tim2)}</span></div>
    <p class="muted">${tglIndo(m.tanggal)}, ${m.jam} WIB<br>${m.lokasi}<br>Penanggung jawab: ${pjGame(m.game)}</p>
    <p><strong>${rupiah(m.harga)}</strong> / tiket</p>
    <a class="btn kecil" href="tiket.html?match=${m.id}">Beli tiket</a></article>`;
}
function tampilError(input, pesan) {         // DOM: tampilkan pesan validasi
  input.classList.toggle('salah', pesan !== '');
  input.parentElement.querySelector('.err').textContent = pesan;
  return pesan === '';
}

// ---------- LOGIKA PER HALAMAN ----------
const halaman = document.body.dataset.page;

// === BERANDA ===
if (halaman === 'beranda') {
  document.getElementById('daftarGame').innerHTML = GAMES.map(g =>
    `<article class="card card-game">
      <img src="${g.foto}" alt="Poster ${g.nama}" class="foto-game" loading="lazy">
      <h3>${g.nama}</h3>
      <p>Total hadiah ${rupiah(g.hadiah)}<br>${g.slot} slot tim<br>Penanggung jawab: <strong>${g.pj}</strong></p></article>`).join('');
  document.getElementById('matchUnggulan').innerHTML = semuaMatch().slice(0, 3).map(kartuMatch).join('');
  document.getElementById('statTim').textContent = semuaTim().length;
  document.getElementById('statMatch').textContent = semuaMatch().length;
  document.getElementById('statHadiah').textContent = rupiah(GAMES.reduce((t, g) => t + g.hadiah, 0));
}

// === JADWAL (fitur filter memakai jQuery) ===
if (halaman === 'jadwal') {
  document.getElementById('daftarMatch').innerHTML = semuaMatch().map(kartuMatch).join('');
  GAMES.forEach(g => $('#filterGame').append(`<option value="${g.id}">${g.nama}</option>`));
  function saring() {                           // jQuery: selection + each
    const kata = $('#cari').val().toLowerCase().trim(), game = $('#filterGame').val();
    let tampil = 0;
    $('.match').each(function () {
      const cocok = ($(this).data('cari').includes(kata)) && (game === 'semua' || $(this).data('game') === game);
      $(this).toggle(cocok);
      if (cocok) tampil++;
    });
    $('#kosong').toggle(tampil === 0);
    $('#jumlah').text(tampil + ' pertandingan ditemukan');
  }
  $('#cari').on('input', saring);
  $('#filterGame').on('change', saring);
  saring();
}

// === PENDAFTARAN TIM ===
if (halaman === 'daftar') {
  const form = document.getElementById('formTim');
  GAMES.forEach(g => form.game.add(new Option(g.nama, g.id)));
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const nama = form.nama.value.trim(), kapten = form.kapten.value.trim(), email = form.email.value.trim();
    const wa = form.wa.value.trim(), game = form.game.value;
    const anggota = form.anggota.value.split('\n').map(a => a.trim()).filter(a => a !== '');
    const hasil = [
      tampilError(form.nama, nama.length < 3 ? 'Nama tim minimal 3 karakter.' :
        semuaTim().some(t => t.game === game && t.nama.toLowerCase() === nama.toLowerCase()) ? 'Nama tim sudah terdaftar di game ini.' : ''),
      tampilError(form.game, game === '' ? 'Pilih game yang dimainkan.' : ''),
      tampilError(form.kapten, kapten.length < 3 ? 'Nama kapten minimal 3 karakter.' : ''),
      tampilError(form.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Format email tidak valid.'),
      tampilError(form.wa, /^08\d{8,11}$/.test(wa) ? '' : 'Nomor WA harus diawali 08 dan 10-13 digit.'),
      tampilError(form.anggota, anggota.length < 5 ? 'Isi minimal 5 anggota (satu nama per baris).' : '')
    ];
    if (hasil.includes(false)) return;           // ada input salah -> berhenti
    const data = ambil('tim');
    const timBaru = { nama, game, kapten, email, wa, anggota };
    data.push(timBaru);
    simpan('tim', data);
    buatMatch(timBaru);                          // otomatis masuk jadwal pertandingan
    form.reset();
    document.getElementById('notif').hidden = false;
    document.getElementById('notif').innerHTML = `Tim "${esc(nama)}" berhasil didaftarkan dan sudah masuk jadwal! <a href="jadwal.html">Lihat jadwal</a>`;
  });
}

// === PESERTA ===
if (halaman === 'peserta') {
  let aktif = 'semua';
  const tombol = document.getElementById('tombolFilter');
  [{ id: 'semua', nama: 'Semua' }].concat(GAMES).forEach(g => {
    const b = document.createElement('button');
    b.className = 'btn kecil alt'; b.textContent = g.nama; b.dataset.id = g.id;
    b.addEventListener('click', () => { aktif = g.id; render(); });
    tombol.appendChild(b);
  });
  function render() {
    const tim = ambil('tim');
    const daftar = semuaTim().filter(t => aktif === 'semua' || t.game === aktif);
    const isi = document.getElementById('isiPeserta');
    isi.innerHTML = '';
    for (let i = 0; i < daftar.length; i++) {    // looping
      const t = daftar[i], milikUser = tim.indexOf(tim.find(x => x.nama === t.nama && x.game === t.game)) !== -1;
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${esc(t.nama)}</td><td>${namaGame(t.game)}</td><td>${esc(t.kapten)}</td>
        <td>${milikUser ? '<button class="btn kecil">Hapus</button>' : '<span class="muted">Peserta resmi</span>'}</td>`;
      if (milikUser) tr.querySelector('button').addEventListener('click', () => {
        if (confirm(`Hapus tim ${t.nama}?`)) {
          simpan('tim', tim.filter(x => !(x.nama === t.nama && x.game === t.game)));
          // hapus jadwal milik tim ini; jadwal lain yang melawannya jadi "Menunggu lawan"
          const jadwal = ambil('matchBaru').filter(m => !(m.tim1 === t.nama && m.game === t.game));
          jadwal.forEach(m => { if (m.tim2 === t.nama && m.game === t.game) m.tim2 = 'Menunggu lawan'; });
          simpan('matchBaru', jadwal);
          render();
        }
      });
      isi.appendChild(tr);
    }
    document.getElementById('totalTim').textContent = daftar.length + ' tim terdaftar';
    tombol.querySelectorAll('button').forEach(b => b.classList.toggle('alt', b.dataset.id !== aktif));
  }
  render();
}

// === TIKET (dengan pilihan metode pembayaran) ===
if (halaman === 'tiket') {
  const form = document.getElementById('formTiket'), total = document.getElementById('total');
  const info = document.getElementById('infoBayar');
  semuaMatch().forEach(m => form.match.add(new Option(`${namaGame(m.game)}: ${m.tim1} vs ${m.tim2} (${m.tanggal})`, m.id)));
  const preset = new URLSearchParams(location.search).get('match');   // dari tombol "Beli tiket"
  if (preset) form.match.value = preset;

  // isi pilihan metode, dikelompokkan: Transfer Bank / E-Wallet
  ['Transfer Bank', 'E-Wallet'].forEach(tipe => {
    const grup = document.createElement('optgroup');
    grup.label = tipe;
    METODE.filter(m => m.tipe === tipe).forEach(m => grup.appendChild(new Option(m.nama, m.id)));
    form.metode.appendChild(grup);
  });

  function hitung() {
    const m = semuaMatch().find(x => x.id === Number(form.match.value));
    const jumlah = m ? m.harga * (Number(form.jumlah.value) || 0) : 0;
    total.textContent = rupiah(jumlah);
    tampilInfo(jumlah);
  }
  function tampilInfo(jumlah) {                  // kotak info tujuan pembayaran
    const mt = METODE.find(x => x.id === form.metode.value);
    info.hidden = !mt;
    if (mt) info.innerHTML = `<h3>${mt.tipe}: ${mt.nama}</h3>
      <p>${mt.tipe === 'E-Wallet' ? 'Kirim ke nomor' : 'Transfer ke rekening'}: <strong>${mt.no}</strong><br>
      Atas nama: ${mt.an}<br>Nominal: <strong>${rupiah(jumlah)}</strong></p>`;
  }
  form.match.addEventListener('change', hitung);
  form.jumlah.addEventListener('input', hitung);
  form.metode.addEventListener('change', hitung);
  hitung();

  function tampilTiket() {
    const t = ambil('tiket'), el = document.getElementById('tiketSaya');
    el.innerHTML = t.length === 0 ? '<p class="kosong">Belum ada tiket dipesan.</p>' :
      t.map(x => `<article class="card"><span class="badge">${esc(x.kode)}</span><h3>${esc(x.laga)}</h3>
        <p class="muted">${esc(x.nama)} &middot; ${x.jumlah} tiket &middot; ${rupiah(x.total)}<br>
        Bayar via: ${esc(x.metode || '-')}</p></article>`).join('');
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const nama = form.nama.value.trim(), email = form.email.value.trim(), jml = Number(form.jumlah.value);
    const hasil = [
      tampilError(form.match, form.match.value === '' ? 'Pilih pertandingan.' : ''),
      tampilError(form.nama, nama.length < 3 ? 'Nama minimal 3 karakter.' : ''),
      tampilError(form.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? '' : 'Format email tidak valid.'),
      tampilError(form.jumlah, Number.isInteger(jml) && jml >= 1 && jml <= 5 ? '' : 'Jumlah tiket 1 sampai 5.'),
      tampilError(form.metode, form.metode.value === '' ? 'Pilih metode pembayaran.' : '')
    ];
    if (hasil.includes(false)) return;
    const m = semuaMatch().find(x => x.id === Number(form.match.value)), data = ambil('tiket');
    const mt = METODE.find(x => x.id === form.metode.value);
    data.push({ kode: 'TKT-' + Date.now().toString().slice(-6), laga: `${m.tim1} vs ${m.tim2}`, nama, jumlah: jml,
      total: m.harga * jml, metode: `${mt.nama} (${mt.tipe})` });
    simpan('tiket', data);
    document.getElementById('notif').hidden = false;
    document.getElementById('notif').textContent = `Pemesanan berhasil! Selesaikan pembayaran via ${mt.nama} ke ${mt.no}. Kode tiket ada di daftar bawah.`;
    form.nama.value = ''; form.email.value = ''; form.jumlah.value = 1; form.metode.value = ''; hitung(); tampilTiket();
  });
  tampilTiket();
}
import React from 'react';

function About() {
  return (
    <section className="max-w-4xl mx-auto py-16 px-6 text-slate-100 animate-fadeIn">
      {/* Judul dengan Aksen Gradasi */}
      <div className="flex items-center space-x-4 mb-8">
        <h2 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
          About Me
        </h2>
        <div className="h-[2px] bg-gradient-to-r from-blue-500 to-transparent flex-grow rounded-full opacity-50"></div>
      </div>

      {/* Grid Konten Utama */}
      <div className="grid md:grid-cols-3 gap-8 items-start">
        
        {/* Kolom Narasi (Kiri ke Tengah) */}
        <div className="md:col-span-2 space-y-5 text-slate-300 leading-relaxed text-base md:text-lg">
          <p>
            Halo! Saya <span className="text-blue-400 font-semibold">Erieal Putra Setiawan</span>, lulusan 
            <span className="text-white font-medium"> D3 Ilmu Manajemen Informatika</span> dari Universitas Budi Luhur[cite: 1]. 
            Saya menjembatani celah antara dunia administrasi data yang presisi dengan pengembangan solusi digital yang modern.
          </p>
          <p>
            Dengan latar belakang yang kuat di bidang analisis data, operasional e-commerce, hingga manajemen 
            administrasi, saya kini memfokuskan energi saya untuk membangun aplikasi web yang interaktif 
            dan responsif menggunakan ekosistem <span className="text-teal-400 font-semibold">React.js & JavaScript</span>.
          </p>
          <p>
            Tidak hanya sekadar visual, saya juga memanfaatkan kekuatan <span className="text-yellow-400 font-semibold">Python</span> untuk 
            membantu mengotomatisasi pekerjaan, mengolah data, dan merancang logika di balik layar yang efisien.
          </p>
        </div>

        {/* Kolom Sorotan Fokus / Kartu Core Nilai (Kanan) */}
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/50 shadow-xl backdrop-blur-sm">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-xl">💻</span>
              <h3 className="font-bold text-white text-sm tracking-wider uppercase">Web Development</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Fokus pada performa, antarmuka modern, dan arsitektur kode React.js yang bersih.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/50 shadow-xl backdrop-blur-sm">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-xl">🐍</span>
              <h3 className="font-bold text-white text-sm tracking-wider uppercase">Python & Automation</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Mengekstrak data, manipulasi berkas Excel/dokumen, dan menyelesaikan masalah lewat logika pemrograman.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/50 shadow-xl backdrop-blur-sm">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-xl">⚙️</span>
              <h3 className="font-bold text-white text-sm tracking-wider uppercase">Administration</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Kemampuan manajemen operasional, ketelitian rekapitulasi data, dan manajemen waktu yang teruji di industri[cite: 1].
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
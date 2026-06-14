import React from 'react';

function Skills() {
  // Mengelompokkan keahlian berdasarkan kategori agar lebih rapi dan terstruktur
  const skillCategories = [
    {
      category: "Web Development",
      description: "Membangun antarmuka web modern yang responsif dan interaktif.",
      items: [
        { name: "React.js", icon: "⚛️", color: "hover:border-cyan-500/50 hover:shadow-cyan-500/10" },
        { name: "JavaScript", icon: "🟨", color: "hover:border-yellow-500/50 hover:shadow-yellow-500/10" },
        { name: "Tailwind CSS", icon: "🎨", color: "hover:border-teal-400/50 hover:shadow-teal-400/10" },
        { name: "HTML5", icon: "🌐", color: "hover:border-orange-500/50 hover:shadow-orange-500/10" },
        { name: "CSS3", icon: "🎨", color: "hover:border-blue-500/50 hover:shadow-blue-500/10" },
        { name: "Node.js", icon: "🟢", color: "hover:border-green-500/50 hover:shadow-green-500/10" },
      ]
    },
    {
      category: "Programming & Data",
      description: "Pemrograman logika dan pengolahan data analitis.",
      items: [
        { name: "Python", icon: "🐍", color: "hover:border-yellow-400/50 hover:shadow-yellow-400/10" },
        { name: "PyCharm", icon: "💻", color: "hover:border-emerald-500/50 hover:shadow-emerald-500/10" },
        { name: "Data Entry", icon: "📊", color: "hover:border-purple-500/50 hover:shadow-purple-500/10" },
      ]
    },
    {
      category: "Administration & Tools",
      description: "Manajemen dokumen, rekapitulasi data, dan produktivitas.",
      items: [
        { name: "MS Excel", icon: "📈", color: "hover:border-green-600/50 hover:shadow-green-600/10" },
        { name: "MS Office Suite", icon: "💼", color: "hover:border-blue-600/50 hover:shadow-blue-600/10" },
        { name: "Google Sheets", icon: "📊", color: "hover:border-green-400/50 hover:shadow-green-400/10" },
        { name: "Canva", icon: "✨", color: "hover:border-indigo-400/50 hover:shadow-indigo-400/10" },
      ]
    }
  ];

  return (
    <section className="max-w-5xl mx-auto py-16 px-6 text-slate-100">
      {/* Judul Halaman */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-teal-400 to-indigo-400 bg-clip-text text-transparent inline-block">
          Skills & Tech Stack
        </h2>
        <p className="text-slate-400 mt-2 text-sm md:text-base">
          Kombinasi keahlian teknis dan alat operasional yang saya kuasai untuk menyelesaikan pekerjaan[cite: 1].
        </p>
      </div>

      {/* Render Kategori */}
      <div className="space-y-12">
        {skillCategories.map((cat, idx) => (
          <div key={idx} className="space-y-4">
            {/* Header Kategori */}
            <div>
              <h3 className="text-xl font-bold text-slate-200 tracking-wide">{cat.category}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{cat.description}</p>
            </div>

            {/* Grid Item di Dalam Kategori */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {cat.items.map((skill) => (
                <div
                  key={skill.name}
                  className={`bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 p-4 rounded-xl flex items-center space-x-3 transition-all duration-300 transform hover:-translate-y-1 hover:bg-slate-800 hover:shadow-lg ${skill.color}`}
                >
                  <span className="text-2xl">{skill.icon}</span>
                  <span className="text-slate-300 font-medium text-sm md:text-base tracking-wide">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
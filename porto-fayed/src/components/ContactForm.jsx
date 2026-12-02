import { useState } from 'react';
import { Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const topics = [
  'Proyek Web Development',
  'Desain UI/UX & Prototype',
  'Peluang Kerja / Rekrutmen',
  'Kolaborasi & Diskusi',
];

export default function ContactForm() {
  const { profile } = portfolioData;
  const [status, setStatus] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: topics[0],
    message: '',
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`[${formData.topic}] Pesan dari ${formData.name}`);
    const body = encodeURIComponent(
      `Nama: ${formData.name}\nEmail: ${formData.email}\nKategori: ${formData.topic}\n\n${formData.message}`,
    );
    setStatus('Membuka aplikasi email dengan pesan yang sudah terisi.');
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="eyebrow block" htmlFor="contact-name">Nama Anda</label>
          <input
            id="contact-name"
            type="text"
            required
            value={formData.name}
            onChange={(event) => setFormData({ ...formData, name: event.target.value })}
            placeholder="Your Name"
            className="field-soft"
          />
        </div>
        <div className="space-y-1.5">
          <label className="eyebrow block" htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            type="email"
            required
            value={formData.email}
            onChange={(event) => setFormData({ ...formData, email: event.target.value })}
            placeholder="email@example.com"
            className="field-soft"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="eyebrow block" htmlFor="contact-topic">Kategori Minat</label>
        <select
          id="contact-topic"
          value={formData.topic}
          onChange={(event) => setFormData({ ...formData, topic: event.target.value })}
          className="field-soft"
        >
          {topics.map((topic) => <option key={topic}>{topic}</option>)}
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="eyebrow block" htmlFor="contact-message">Pesan Anda</label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={formData.message}
          onChange={(event) => setFormData({ ...formData, message: event.target.value })}
          placeholder="Ceritakan gambaran singkat kebutuhan atau ide Anda..."
          className="field-soft resize-y"
        />
      </div>

      <button type="submit" className="spotlight btn-dark-pill w-full">
        <Send size={14} aria-hidden="true" />
        <span>Kirim Pesan</span>
      </button>

      {status && (
        <p className="text-xs font-medium text-[#2B6E3F]" role="status">
          {status}
        </p>
      )}
    </form>
  );
}

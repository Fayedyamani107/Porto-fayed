import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, MapPin, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { scrollReveal, viewportOnce } from '../lib/motion';

const topics = [
  'Proyek Web Development',
  'Desain UI/UX & Prototype',
  'Peluang Kerja / Rekrutmen',
  'Ngobrol Santai / Kolaborasi',
];

export default function Contact() {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: topics[0],
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const field = document.createElement('textarea');
        field.value = profile.email;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        document.execCommand('copy');
        field.remove();
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatus('Salin email gagal. Silakan pilih alamat email secara manual.');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`[${formData.topic}] Pesan dari ${formData.name}`);
    const body = encodeURIComponent(
      `Nama: ${formData.name}\nEmail: ${formData.email}\nKategori: ${formData.topic}\n\n${formData.message}`,
    );
    setStatus('Membuka aplikasi email dengan pesan yang sudah terisi.');
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const renderSocial = (item) => (
    <a
      key={`${item.url}-${item.handle}`}
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="tile min-h-14 py-3"
    >
      <span className="flex min-w-0 flex-col">
        <span className="text-sm font-medium text-ink">{item.name}</span>
        <span className="truncate font-mono text-[0.65rem] text-muted">{item.handle}</span>
      </span>
      <ArrowUpRight size={15} className="shrink-0 text-accent" aria-hidden="true" />
    </a>
  );

  return (
    <section id="contact" className="section-space rule-top scroll-mt-24">
      <div className="page-container space-y-12">
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-3xl space-y-4"
        >
          <p className="eyebrow">05 — Kontak &amp; Kolaborasi</p>
          <h2 className="serif-display text-4xl text-ink sm:text-6xl">
            Punya ide proyek atau mau <em className="font-normal text-accent">ngobrol santai</em>?
          </h2>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            Terbuka untuk tawaran kerja sama, lowongan front-end developer, proyek UI/UX, atau sekadar sharing seputar web development.
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-12">
          <motion.div
            variants={scrollReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="card flex flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-6"
          >
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="hero-status">
                  <span className="status-dot" aria-hidden="true" />
                  <span>{profile.availability}</span>
                </span>
                <span className="mono-meta flex items-center gap-2 text-muted">
                  <MapPin size={13} className="text-accent" aria-hidden="true" />
                  {profile.location}
                </span>
              </div>

              <div className="space-y-2">
                <span className="meta-label">Email</span>
                <a
                  href={`mailto:${profile.email}`}
                  className="serif-display block break-words text-2xl text-ink underline decoration-hairline underline-offset-8 transition-colors hover:text-accent sm:text-4xl"
                >
                  {profile.email}
                </a>
              </div>
            </div>

            <div className="space-y-6">
              <button type="button" onClick={handleCopyEmail} className="button-primary self-start" aria-live="polite">
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copied ? 'Email Berhasil Disalin!' : 'Salin Email'}</span>
              </button>

              <div className="space-y-3 border-t border-hairline pt-6">
                <div className="flex items-end justify-between gap-3">
                  <h3 className="font-serif text-xl text-ink">Media Sosial &amp; Profil</h3>
                  <span className="mono-meta text-muted">{profile.socials.length + profile.profileLinks.length} tautan</span>
                </div>
                <p className="text-sm leading-relaxed text-muted">
                  Tinjau karya desain, repositori kode, atau hubungi saya langsung lewat profil di bawah ini.
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {[...profile.socials, ...profile.profileLinks].map(renderSocial)}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={scrollReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="card space-y-6 p-6 sm:p-8 lg:col-span-6"
          >
            <div className="space-y-1">
              <h3 className="font-serif text-2xl text-ink">Kirim Pesan</h3>
              <p className="text-xs leading-relaxed text-muted">
                Formulir membuka aplikasi email Anda dengan pesan yang sudah terisi.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="meta-label" htmlFor="contact-name">Nama Anda</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                    placeholder="Nama Anda"
                    className="field"
                  />
                </div>
                <div className="space-y-1">
                  <label className="meta-label" htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                    placeholder="nama@email.com"
                    className="field"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="meta-label" htmlFor="contact-topic">Kategori Minat</label>
                <select
                  id="contact-topic"
                  value={formData.topic}
                  onChange={(event) => setFormData({ ...formData, topic: event.target.value })}
                  className="field"
                >
                  {topics.map((topic) => <option key={topic}>{topic}</option>)}
                </select>
              </div>

              <div className="space-y-1">
                <label className="meta-label" htmlFor="contact-message">Pesan Anda</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                  placeholder="Ceritakan gambaran singkat kebutuhan atau ide Anda..."
                  className="field resize-y"
                />
              </div>

              <button type="submit" className="button-primary w-full">
                <Send size={14} aria-hidden="true" />
                <span>Kirim Pesan</span>
              </button>

              {status && <p className="mono-meta text-accent" role="status">{status}</p>}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Home,
  Info,
  Users,
  Briefcase,
  Newspaper,
  Calendar,
  Image as ImageIcon,
  Video,
  FileText,
  MapPin,
  Award,
  Compass,
  Shield,
  Phone,
  Menu,
  X,
  Search,
  Share2,
  Plus,
  Edit3,
  Trash2,
  Eye,
  Lock,
  LogOut,
  CheckCircle2,
  AlertCircle,
  Settings,
  LayoutDashboard,
  Upload,
  Download,
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  UserCheck,
  Database,
  Sparkles,
  BookOpen,
  Megaphone,
  FileCheck,
  Globe,
  Copy,
  Check
} from 'lucide-react';

const OFFICIAL_KWARRAN_LOGO_URL = "https://iili.io/Ki3JqDx.png";

const createScoutingSceneDataUri = ({
  primaryColor = '#3e2723',
  secondaryColor = '#4e342e',
  accentColor = '#eab308',
  badgeText = 'PRAMUKA'
}) => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${primaryColor}" />
          <stop offset="60%" stop-color="${secondaryColor}" />
          <stop offset="100%" stop-color="#1c100b" />
        </linearGradient>
        <pattern id="gridPattern" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="1200" height="675" fill="url(#bgGrad)" />
      <rect width="1200" height="675" fill="url(#gridPattern)" />
      <circle cx="980" cy="140" r="220" fill="${accentColor}" fill-opacity="0.12" />
      <circle cx="190" cy="560" r="190" fill="#ffffff" fill-opacity="0.06" />
      <polygon points="0,675 340,390 640,675" fill="rgba(0,0,0,0.18)" />
      <polygon points="420,675 820,330 1200,675" fill="rgba(0,0,0,0.24)" />
      <rect x="64" y="64" width="1072" height="547" rx="24" fill="none" stroke="${accentColor}" stroke-opacity="0.45" stroke-width="2" />
      <g transform="translate(110, 125)">
        <rect x="0" y="0" width="210" height="42" rx="21" fill="${accentColor}" />
        <text x="105" y="27" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="16" font-weight="800" fill="#1c100b" letter-spacing="2">${badgeText}</text>
      </g>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

const TunasKelapaLogo = ({ size = 44, className = '', logoUrl = OFFICIAL_KWARRAN_LOGO_URL }) => {
  const [imgFailed, setImgFailed] = useState(false);
  useEffect(() => {
    setImgFailed(false);
  }, [logoUrl]);
  if (logoUrl && !imgFailed) {
    return (
      <img
        src={logoUrl}
        alt="Logo Kwartir Ranting Cisaga"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        onError={() => setImgFailed(true)}
        className={`rounded-full object-contain bg-white/95 p-0.5 border-2 border-amber-400 shadow-sm ${className}`}
      />
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-label="Logo Tunas Kelapa Gerakan Pramuka">
      <circle cx="50" cy="50" r="47" fill="#3e2723" stroke="#eab308" strokeWidth="3.5" />
      <path
        d="M50 18 C43 26, 42 35, 48 43 C37 39, 27 43, 24 53 C34 52, 42 55, 47 62 L47 80 L53 80 L53 62 C58 55, 66 52, 76 53 C73 43, 63 39, 52 43 C58 35, 57 26, 50 18 Z"
        fill="#facc15"
      />
      <path d="M35 81 Q50 73 65 81" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
};

export default function App() {
  const [settings, setSettings] = useState({
  "siteName": "PORTAL DIGITAL GERAKAN PRAMUKA KWARTIR RANTING CISAGA",
  "headerTitle": "GERAKAN PRAMUKA KWARRAN CISAGA",
  "headerSubtitle": "MASA BAKTI 2026–2029",
  "period": "2026–2029",
  "logoUrl": "https://iili.io/Ki3JqDx.png",
  "heroBannerUrl": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22675%22%20viewBox%3D%220%200%201200%20675%22%3E%0A%20%20%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%20%20%3ClinearGradient%20id%3D%22bgGrad%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%233e2723%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2260%25%22%20stop-color%3D%22%234e342e%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%231c100b%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%20%20%3Cpattern%20id%3D%22gridPattern%22%20width%3D%2248%22%20height%3D%2248%22%20patternUnits%3D%22userSpaceOnUse%22%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M%2048%200%20L%200%200%200%2048%22%20fill%3D%22none%22%20stroke%3D%22rgba(255%2C255%2C255%2C0.05)%22%20stroke-width%3D%221%22%2F%3E%0A%20%20%20%20%20%20%20%20%3C%2Fpattern%3E%0A%20%20%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%20%20%3Crect%20width%3D%221200%22%20height%3D%22675%22%20fill%3D%22url(%23bgGrad)%22%20%2F%3E%0A%20%20%20%20%20%20%3Crect%20width%3D%221200%22%20height%3D%22675%22%20fill%3D%22url(%23gridPattern)%22%20%2F%3E%0A%20%20%20%20%20%20%3Ccircle%20cx%3D%22980%22%20cy%3D%22140%22%20r%3D%22220%22%20fill%3D%22%23eab308%22%20fill-opacity%3D%220.12%22%20%2F%3E%0A%20%20%20%20%20%20%3Ccircle%20cx%3D%22190%22%20cy%3D%22560%22%20r%3D%22190%22%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.06%22%20%2F%3E%0A%20%20%20%20%20%20%3Cpolygon%20points%3D%220%2C675%20340%2C390%20640%2C675%22%20fill%3D%22rgba(0%2C0%2C0%2C0.18)%22%20%2F%3E%0A%20%20%20%20%20%20%3Cpolygon%20points%3D%22420%2C675%20820%2C330%201200%2C675%22%20fill%3D%22rgba(0%2C0%2C0%2C0.24)%22%20%2F%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%2264%22%20y%3D%2264%22%20width%3D%221072%22%20height%3D%22547%22%20rx%3D%2224%22%20fill%3D%22none%22%20stroke%3D%22%23eab308%22%20stroke-opacity%3D%220.45%22%20stroke-width%3D%222%22%20%2F%3E%0A%20%20%20%20%20%20%3Cg%20transform%3D%22translate(110%2C%20125)%22%3E%0A%20%20%20%20%20%20%20%20%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22210%22%20height%3D%2242%22%20rx%3D%2221%22%20fill%3D%22%23eab308%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Ctext%20x%3D%22105%22%20y%3D%2227%22%20text-anchor%3D%22middle%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20sans-serif%22%20font-size%3D%2216%22%20font-weight%3D%22800%22%20fill%3D%22%231c100b%22%20letter-spacing%3D%222%22%3EKWARTIR%20RANTING%20CISAGA%3C%2Ftext%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%3C%2Fsvg%3E",
  "chairmanGreeting": "Salam Pramuka. Puji syukur kita panjatkan ke hadirat Tuhan Yang Maha Esa atas rahmat dan karunia-Nya. Portal Digital Gerakan Pramuka Kwartir Ranting Cisaga Masa Bakti 2026–2029 hadir sebagai sarana informasi resmi, dokumentasi kegiatan, koordinasi Gugus Depan, dan pelayanan administrasi kepramukaan di wilayah Kwartir Ranting Cisaga. Mari bersama-sama membina generasi muda yang berkarakter, berakhlak mulia, terampil, dan setia kepada Negara Kesatuan Republik Indonesia.",
  "chairmanName": "[Nama Ketua Kwarran — Belum Diisi / Menunggu Data Resmi]",
  "chairmanTitle": "Ketua Kwartir Ranting Cisaga Masa Bakti 2026–2029",
  "chairmanPhotoUrl": "data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%221200%22%20height%3D%22675%22%20viewBox%3D%220%200%201200%20675%22%3E%0A%20%20%20%20%20%20%3Cdefs%3E%0A%20%20%20%20%20%20%20%20%3ClinearGradient%20id%3D%22bgGrad%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%234e342e%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%2260%25%22%20stop-color%3D%22%233e2723%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%231c100b%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3C%2FlinearGradient%3E%0A%20%20%20%20%20%20%20%20%3Cpattern%20id%3D%22gridPattern%22%20width%3D%2248%22%20height%3D%2248%22%20patternUnits%3D%22userSpaceOnUse%22%3E%0A%20%20%20%20%20%20%20%20%20%20%3Cpath%20d%3D%22M%2048%200%20L%200%200%200%2048%22%20fill%3D%22none%22%20stroke%3D%22rgba(255%2C255%2C255%2C0.05)%22%20stroke-width%3D%221%22%2F%3E%0A%20%20%20%20%20%20%20%20%3C%2Fpattern%3E%0A%20%20%20%20%20%20%3C%2Fdefs%3E%0A%20%20%20%20%20%20%3Crect%20width%3D%221200%22%20height%3D%22675%22%20fill%3D%22url(%23bgGrad)%22%20%2F%3E%0A%20%20%20%20%20%20%3Crect%20width%3D%221200%22%20height%3D%22675%22%20fill%3D%22url(%23gridPattern)%22%20%2F%3E%0A%20%20%20%20%20%20%3Ccircle%20cx%3D%22980%22%20cy%3D%22140%22%20r%3D%22220%22%20fill%3D%22%23eab308%22%20fill-opacity%3D%220.12%22%20%2F%3E%0A%20%20%20%20%20%20%3Ccircle%20cx%3D%22190%22%20cy%3D%22560%22%20r%3D%22190%22%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.06%22%20%2F%3E%0A%20%20%20%20%20%20%3Cpolygon%20points%3D%220%2C675%20340%2C390%20640%2C675%22%20fill%3D%22rgba(0%2C0%2C0%2C0.18)%22%20%2F%3E%0A%20%20%20%20%20%20%3Cpolygon%20points%3D%22420%2C675%20820%2C330%201200%2C675%22%20fill%3D%22rgba(0%2C0%2C0%2C0.24)%22%20%2F%3E%0A%20%20%20%20%20%20%3Crect%20x%3D%2264%22%20y%3D%2264%22%20width%3D%221072%22%20height%3D%22547%22%20rx%3D%2224%22%20fill%3D%22none%22%20stroke%3D%22%23eab308%22%20stroke-opacity%3D%220.45%22%20stroke-width%3D%222%22%20%2F%3E%0A%20%20%20%20%20%20%3Cg%20transform%3D%22translate(110%2C%20125)%22%3E%0A%20%20%20%20%20%20%20%20%3Crect%20x%3D%220%22%20y%3D%220%22%20width%3D%22210%22%20height%3D%2242%22%20rx%3D%2221%22%20fill%3D%22%23eab308%22%20%2F%3E%0A%20%20%20%20%20%20%20%20%3Ctext%20x%3D%22105%22%20y%3D%2227%22%20text-anchor%3D%22middle%22%20font-family%3D%22system-ui%2C%20-apple-system%2C%20sans-serif%22%20font-size%3D%2216%22%20font-weight%3D%22800%22%20fill%3D%22%231c100b%22%20letter-spacing%3D%222%22%3EKETUA%20KWARRAN%20CISAGA%3C%2Ftext%3E%0A%20%20%20%20%20%20%3C%2Fg%3E%0A%20%20%20%20%3C%2Fsvg%3E",
  "secretariatAddress": "[Alamat Sekretariat Kwarran Cisaga — Belum Diisi / Menunggu Data Resmi]",
  "whatsapp": "[Nomor WhatsApp Resmi — Belum Diisi]",
  "email": "kwarrancisaga.2026@example.org",
  "facebookUrl": "https://facebook.com",
  "instagramUrl": "https://instagram.com",
  "youtubeUrl": "https://youtube.com",
  "footerText": "Portal Digital Gerakan Pramuka Kwartir Ranting Cisaga • Masa Bakti 2026–2029. Dikelola oleh Bidang Kominfo Kwarran Cisaga.",
  "mediaProvider": "spark-data-url",
  "mediaProviderNote": "Mode Hemat Paket Spark (Gratis): Menggunakan penyimpanan data URL terkompresi / tautan eksternal tanpa mengaktifkan layanan berbayar."
});
  const [activePage, setActivePage] = useState('beranda');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-stone-100/80 text-slate-900 font-sans antialiased">
      <header className="sticky top-0 z-40 bg-stone-950/95 text-white border-b border-amber-400/35 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActivePage('beranda')}
            className="flex items-center gap-3 text-left cursor-pointer"
          >
            <TunasKelapaLogo size={46} logoUrl={settings.logoUrl} />
            <div>
              <div className="text-sm sm:text-lg font-extrabold tracking-wide text-white">
                {settings.headerTitle}
              </div>
              <div className="text-xs font-bold tracking-widest text-amber-400 uppercase">
                {settings.headerSubtitle}
              </div>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-stone-900 text-amber-300 border border-stone-700"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <section className="rounded-3xl bg-gradient-to-br from-stone-950 via-stone-900 to-amber-950 text-white p-8 sm:p-12 border-b-4 border-amber-400 shadow-xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 border border-amber-400/40 px-4 py-1 text-xs font-bold text-amber-300">
            <Sparkles className="h-4 w-4" />
            <span>{settings.siteName}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold">{settings.headerTitle}</h1>
          <p className="text-stone-200 max-w-2xl leading-relaxed">{settings.chairmanGreeting}</p>
        </section>
      </main>

      <footer className="bg-stone-950 text-stone-200 border-t-4 border-amber-400 py-8 px-4 text-center text-xs">
        {settings.footerText}
      </footer>
    </div>
  );
}

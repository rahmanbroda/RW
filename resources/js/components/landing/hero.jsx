import {
  ArrowRight,
  BadgeCheck,
  BellRing,
  Download,
  FileCheck2,
  LockKeyhole,
  MapPin,
  PenLine,
  ReceiptText,
  ShieldCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatCompactRupiah, formatNumber, scrollToSection } from '@/lib/utils';
import { announcements, rwProfile, transparency } from '@/data/landing';

const highlights = [
  { icon: FileCheck2, label: 'Surat pengantar digital berjenjang RT → RW' },
  { icon: PenLine, label: 'Surat dicetak & ditandatangani manual RT/RW' },
  { icon: Wallet, label: 'Kas RT/RW transparan & bisa diaudit warga' },
];

const urgencyStyles = {
  darurat: 'bg-red-50 text-red-700 ring-red-200',
  penting: 'bg-amber-50 text-amber-800 ring-amber-200',
  umum: 'bg-teal-50 text-teal-800 ring-teal-200',
};

const urgencyDot = {
  darurat: 'bg-red-500',
  penting: 'bg-amber-500',
  umum: 'bg-teal-500',
};

function Hero() {
  const paidPercent = Math.round(
    (transparency.paidHouseholds / transparency.totalHouseholds) * 100,
  );

  return (
    <section id="beranda" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,oklch(0.94_0.04_168)_0%,transparent_55%),radial-gradient(ellipse_at_bottom_left,oklch(0.95_0.03_80)_0%,transparent_50%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[32rem] bg-grid-soft opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="animate-rise">
          <Badge variant="soft" className="mb-5 gap-2 px-3.5 py-1.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-brand" />
            </span>
            Portal Resmi {rwProfile.name}
          </Badge>

          <h1 className="text-4xl leading-[1.08] font-extrabold sm:text-5xl lg:text-[3.4rem]">
            Warga guyub,{' '}
            <span className="bg-gradient-to-r from-teal-700 via-emerald-600 to-teal-500 bg-clip-text text-transparent">
              layanan digital
            </span>{' '}
            satu pintu.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {rwProfile.name} menghadirkan administrasi, surat pengantar, iuran, dan kas
            lingkungan dalam satu portal yang transparan — bisa diakses dari mana saja,{' '}
            {rwProfile.kelurahan}, {rwProfile.kota}.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={() => scrollToSection('#masuk')}>
              Masuk Portal Warga
              <ArrowRight aria-hidden="true" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => scrollToSection('#transparansi')}>
              <ReceiptText aria-hidden="true" />
              Lihat Transparansi Kas
            </Button>
          </div>

          <ul className="mt-8 grid gap-2.5 sm:grid-cols-1">
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5 text-sm font-medium text-foreground/85">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-soft text-brand">
                  <Icon className="size-3.5" aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-6">
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
                <Users className="size-4.5" aria-hidden="true" />
              </span>
              <p className="text-sm leading-tight">
                <span className="block font-extrabold">{formatNumber(rwProfile.stats[0].value)}+ KK</span>
                <span className="text-xs text-muted-foreground">terdata di {rwProfile.stats[2].value} RT</span>
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-sky-100 text-sky-700">
                <BadgeCheck className="size-4.5" aria-hidden="true" />
              </span>
              <p className="text-sm leading-tight">
                <span className="block font-extrabold">{paidPercent}% iuran lunas</span>
                <span className="text-xs text-muted-foreground">Desember 2026</span>
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-amber-100 text-amber-700">
                <LockKeyhole className="size-4.5" aria-hidden="true" />
              </span>
              <p className="text-sm leading-tight">
                <span className="block font-extrabold">Data terenkripsi</span>
                <span className="text-xs text-muted-foreground">sesuai UU PDP</span>
              </p>
            </div>
          </div>
        </div>

        <div className="relative animate-rise [animation-delay:120ms]">
          <div
            aria-hidden="true"
            className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-teal-600/15 via-emerald-400/10 to-amber-300/20 blur-2xl"
          />

          <div className="relative rounded-[2rem] border border-white/60 bg-white/85 p-3 shadow-2xl shadow-teal-900/10 backdrop-blur-xl sm:p-4">
            <div className="overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-teal-800 to-emerald-950 text-white">
              <div className="flex items-center justify-between px-5 pt-5">
                <div>
                  <p className="text-[0.875rem] font-semibold tracking-wider text-emerald-200/80 uppercase">
                    Kas Lingkungan
                  </p>
                  <p className="mt-1 text-2xl font-extrabold tracking-tight">
                    {formatCompactRupiah(transparency.rwCash)}
                  </p>
                  <p className="text-xs text-emerald-100/70">Saldo kas RW · Desember 2026</p>
                </div>
                <Badge className="border-white/20 bg-white/10 text-emerald-100 backdrop-blur" variant="outline">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  Live
                </Badge>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 px-5">
                <div className="rounded-xl bg-white/10 px-3 py-2.5 backdrop-blur">
                  <p className="text-[0.8125rem] text-emerald-100/70">Pemasukan Des</p>
                  <p className="text-sm font-bold">{formatCompactRupiah(transparency.rwInflow)}</p>
                </div>
                <div className="rounded-xl bg-white/10 px-3 py-2.5 backdrop-blur">
                  <p className="text-[0.8125rem] text-emerald-100/70">Pengeluaran Des</p>
                  <p className="text-sm font-bold">{formatCompactRupiah(transparency.rwOutflow)}</p>
                </div>
              </div>

              <div className="mt-4 rounded-t-[1.25rem] bg-white px-5 pt-4 pb-5 text-foreground">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold">Iuran warga Desember</p>
                  <p className="text-xs font-extrabold text-teal-700">{paidPercent}%</p>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-teal-600 to-emerald-500"
                    style={{ width: `${paidPercent}%` }}
                  />
                </div>
                <p className="mt-1.5 text-[0.875rem] text-muted-foreground">
                  {formatNumber(transparency.paidHouseholds)} dari{' '}
                  {formatNumber(transparency.totalHouseholds)} KK sudah membayar
                </p>

                <div className="mt-4 space-y-2">
                  <p className="text-[0.875rem] font-bold tracking-wide text-muted-foreground uppercase">
                    Pengumuman terbaru
                  </p>
                  {announcements.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start gap-2.5 rounded-xl border bg-background/60 px-3 py-2"
                    >
                      <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${urgencyDot[item.urgency]}`} />
                      <div className="min-w-0">
                        <p className="line-clamp-1 text-xs font-semibold">{item.title}</p>
                        <p className="mt-0.5 text-[0.8125rem] text-muted-foreground">{item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-3 hidden sm:block lg:-left-8">
            <div className="flex items-center gap-3 rounded-2xl border border-border/70 bg-white/95 px-4 py-3 shadow-xl shadow-teal-900/10 backdrop-blur">
              <span className="grid size-9 place-items-center rounded-xl bg-emerald-100 text-emerald-700">
                <FileCheck2 className="size-4.5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold">Surat domisili disetujui</p>
                <p className="text-[0.875rem] text-muted-foreground">RT 03 → RW · 6 jam</p>
              </div>
              <Badge variant="soft" className="ml-1 text-[0.8125rem]">
                TTD
              </Badge>
            </div>
          </div>

          <div className="absolute -top-4 -right-2 hidden sm:block lg:-right-5">
            <div className="flex items-center gap-2 rounded-full border border-border/70 bg-white/95 px-3.5 py-2 shadow-lg shadow-teal-900/10 backdrop-blur">
              <BellRing className="size-3.5 text-amber-600" aria-hidden="true" />
              <span className="text-[0.875rem] font-bold">Tagihan Desember terkirim via WhatsApp</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container-page mt-14">
        <div className="grid grid-cols-2 gap-3 rounded-3xl border bg-card/70 p-2 shadow-xs backdrop-blur sm:grid-cols-4 sm:gap-0 sm:p-0">
          {rwProfile.stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center justify-center gap-1 px-4 py-5 text-center ${
                index !== 0 ? 'sm:border-l' : ''
              }`}
            >
              <p className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                {stat.label === 'Tahun Berdiri' ? stat.value : formatNumber(stat.value)}
                {stat.suffix ? (
                  <span className="ml-1 text-sm font-bold text-muted-foreground">{stat.suffix}</span>
                ) : null}
              </p>
              <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;

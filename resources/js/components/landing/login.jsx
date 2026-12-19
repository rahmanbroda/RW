import { useState } from 'react';
import { router } from '@inertiajs/react';
import { ArrowRight, CheckCircle2, KeyRound, Loader2, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const faqs = [
    {
        id: 'daftar',
        question: 'Bagaimana cara masuk ke portal warga?',
        answer:
            'Gunakan NIK atau email yang sudah terdaftar dan diverifikasi Ketua RT sebagai username, lalu masukkan kata sandi akun Anda. Jika belum punya akun, hubungi pengurus RT untuk pendaftaran awal.',
    },
    {
        id: 'data',
        question: 'Apakah data pribadi saya aman?',
        answer:
            'NIK dan nomor KK disimpan terenkripsi. Setiap RT terisolasi ketat — hanya pengurus RT Anda dan RW berwenang yang dapat mengakses data kependudukan.',
    },
    {
        id: 'surat',
        question: 'Berapa lama pengurusan surat pengantar?',
        answer:
            'Setelah pengajuan, Ketua RT memverifikasi lalu diteruskan ke RW bila perlu pengesahan. Rata-rata selesai kurang dari 24 jam, surat siap dicetak dan ditandatangani manual.',
    },
    {
        id: 'iuran',
        question: 'Bagaimana melihat tagihan dan riwayat bayar iuran?',
        answer:
            'Semua tagihan tampil di dasbor warga dengan instruksi transfer bank ke rekening kas RT dan unggah bukti transfer. Kuitansi digital terbit otomatis setelah diverifikasi bendahara.',
    },
];

const demoAccounts = [
    { role: 'Admin RT', credential: '3276010101900001' },
    { role: 'Admin RW', credential: 'rw05@rw05sukamaju.id' },
];

function LoginCard() {
    const [identifier, setIdentifier] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [feedback, setFeedback] = useState(null);

    const canSubmit = identifier.trim().length > 0 && password.length > 0;

    const handleSubmit = (event) => {
        event.preventDefault();
        setSubmitting(true);
        setFeedback(null);

        window.setTimeout(() => {
            router.visit('/warga');
        }, 500);
    };

    return (
        <div className="relative overflow-hidden rounded-[2rem] border bg-card p-6 shadow-2xl shadow-teal-900/10 sm:p-8">
            <div aria-hidden="true" className="absolute -top-16 -right-16 size-48 rounded-full bg-brand-soft/60 blur-2xl" />
            <div className="relative">
                <div className="flex items-center gap-2.5">
                    <span className="grid size-10 place-items-center rounded-2xl bg-brand text-brand-foreground">
                        <KeyRound className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                        <p className="font-display text-base font-extrabold leading-tight">Portal Warga & Pengurus</p>
                        <p className="text-xs text-muted-foreground">Satu akun untuk semua layanan RW</p>
                    </div>
                </div>

                <form className="mt-6 space-y-3" onSubmit={handleSubmit}>
                    <div className="space-y-1.5">
                        <label htmlFor="login-identifier" className="text-xs font-bold text-foreground/80">
                            NIK atau Email
                        </label>
                        <Input
                            id="login-identifier"
                            name="identifier"
                            autoComplete="username"
                            placeholder="3276xxxxxxxxxxxx atau nama@email.com"
                            value={identifier}
                            onChange={(event) => setIdentifier(event.target.value)}
                            className="h-11"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                            <label htmlFor="login-password" className="text-xs font-bold text-foreground/80">
                                Kata sandi
                            </label>
                            <button
                                type="button"
                                className="text-[0.875rem] font-semibold text-brand underline-offset-2 hover:underline"
                                onClick={() =>
                                    setFeedback({
                                        type: 'info',
                                        message:
                                            'Lupa kata sandi? Hubungi Sekretariat RW 05 di 0813-2000-1102 untuk reset akun.',
                                    })
                                }
                            >
                                Lupa kata sandi?
                            </button>
                        </div>
                        <div className="relative">
                            <Input
                                id="login-password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="current-password"
                                placeholder="Masukkan kata sandi"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                className="h-11 pr-11"
                            />
                            <button
                                type="button"
                                className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted-foreground hover:text-foreground"
                                aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                                onClick={() => setShowPassword((value) => !value)}
                            >
                                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                            </button>
                        </div>
                    </div>

                    <Button className="w-full" size="lg" type="submit" disabled={!canSubmit || submitting}>
                        {submitting ? (
                            <>
                                <Loader2 className="animate-spin" aria-hidden="true" />
                                Memverifikasi…
                            </>
                        ) : (
                            <>
                                Masuk ke Portal
                                <ArrowRight aria-hidden="true" />
                            </>
                        )}
                    </Button>

                    {feedback ? (
                        <p
                            role="status"
                            className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[0.875rem] leading-relaxed text-amber-900"
                        >
                            {feedback.message}
                        </p>
                    ) : null}
                </form>

                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 rounded-xl bg-muted/60 px-3 py-2 text-[0.8125rem] text-muted-foreground">
                    <span className="font-semibold text-foreground/70">Akun demo:</span>
                    {demoAccounts.map((account) => (
                        <span key={account.role}>
                            {account.role} · <span className="font-mono">{account.credential}</span>
                        </span>
                    ))}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" className="justify-start gap-2 px-3" asChild>
                        <a href="/admin">
                            <span className="grid size-6 place-items-center rounded-lg bg-emerald-100 text-[0.8125rem] font-extrabold text-emerald-700">RT</span>
                            <span className="text-left text-[0.875rem] leading-tight font-semibold">
                                Pengurus RT
                                <span className="block font-normal text-muted-foreground">Verifikasi warga</span>
                            </span>
                        </a>
                    </Button>
                    <Button variant="outline" size="sm" className="justify-start gap-2 px-3" asChild>
                        <a href="/admin-rw">
                            <span className="grid size-6 place-items-center rounded-lg bg-amber-100 text-[0.8125rem] font-extrabold text-amber-700">RW</span>
                            <span className="text-left text-[0.875rem] leading-tight font-semibold">
                                Pengurus RW
                                <span className="block font-normal text-muted-foreground">Konsolidasi data</span>
                            </span>
                        </a>
                    </Button>
                </div>

                <p className="mt-4 text-center text-[0.8125rem] leading-relaxed text-muted-foreground">
                    Prototipe: klik <span className="font-semibold text-foreground/80">Masuk ke Portal</span> dengan
                    kredensial apa pun untuk membuka demo dasbor warga.
                </p>

                <p className="mt-4 flex items-center justify-center gap-1.5 text-[0.8125rem] text-muted-foreground">
                    <ShieldCheck className="size-3" aria-hidden="true" />
                    Data dilindungi UU PDP · TLS 1.3 · Enkripsi at rest
                </p>
            </div>
        </div>
    );
}

function LoginSection() {
    const [openId, setOpenId] = useState(faqs[0].id);

    return (
        <section id="masuk" className="section-anchor relative overflow-hidden border-t bg-gradient-to-b from-background via-brand-soft/25 to-background py-16 sm:py-20 lg:py-24">
            <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 w-1/2 bg-grid-soft opacity-30 [mask-image:linear-gradient(to_left,black,transparent)]" />
            <div className="container-page grid gap-10 lg:grid-cols-[1fr_420px] lg:items-start lg:gap-16">
                <div>
                    <Badge variant="soft" className="px-3 py-1 text-[0.875rem] tracking-wide uppercase">
                        Gerbang Masuk
                    </Badge>
                    <h2 className="mt-4 text-2xl font-bold sm:text-3xl lg:text-[2rem]">
                        Semua urusan lingkungan, cukup dari ponsel
                    </h2>
                    <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                        Satu akun untuk mengurus surat, membayar iuran, memantau kas, dan menerima pengumuman penting. Cepat, transparan, tanpa antre.
                    </p>

                    <ul className="mt-6 grid gap-2.5">
                        {[
                            'Ajukan dan cetak surat pengantar untuk ditandatangani',
                            'Bayar iuran lewat transfer bank & unggah bukti',
                            'Pantau saldo kas RT & RW secara real-time',
                            'Terima pengumuman penting langsung via WhatsApp',
                        ].map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm">
                                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                                {item}
                            </li>
                        ))}
                    </ul>

                    <div className="mt-8 space-y-2">
                        <h3 className="text-sm font-extrabold">Pertanyaan yang sering diajukan</h3>
                        {faqs.map((faq) => {
                            const isOpen = openId === faq.id;

                            return (
                                <div key={faq.id} className="overflow-hidden rounded-2xl border bg-card">
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        onClick={() => setOpenId(isOpen ? null : faq.id)}
                                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold"
                                    >
                                        {faq.question}
                                        <span
                                            className={cn(
                                                'grid size-6 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground transition-transform',
                                                isOpen && 'rotate-45',
                                            )}
                                        >
                                            <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                                                <path d="M12 5v14M5 12h14" />
                                            </svg>
                                        </span>
                                    </button>
                                    {isOpen ? (
                                        <p className="border-t px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                                            {faq.answer}
                                        </p>
                                    ) : null}
                                </div>
                            );
                        })}
                    </div>
                </div>

                <LoginCard />
            </div>
        </section>
    );
}

export default LoginSection;

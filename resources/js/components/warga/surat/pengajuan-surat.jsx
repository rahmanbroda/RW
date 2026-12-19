import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn, maskNik } from '@/lib/utils';
import HasilPengajuan from '@/components/warga/surat/hasil-pengajuan';
import { warga } from '@/data/warga';

const tujuanUmum = ['Sekolah / Pendidikan', 'Pekerjaan', 'Perbankan', 'Kesehatan', 'KUA / Kelurahan', 'Lainnya'];

function PengajuanSurat({ surat, onBatal }) {
    const [step, setStep] = useState(1);
    const [tujuan, setTujuan] = useState(tujuanUmum[0]);
    const [keperluan, setKeperluan] = useState('');
    const [lampiran, setLampiran] = useState([]);
    const [submitting, setSubmitting] = useState(false);
    const [done, setDone] = useState(false);

    const canSubmit = keperluan.trim().length >= 10 && lampiran.length >= surat.documents.length;

    const submit = (event) => {
        event.preventDefault();
        setSubmitting(true);
        window.setTimeout(() => {
            setSubmitting(false);
            setDone(true);
            setStep(3);
        }, 700);
    };

    const steps = [
        { id: 1, label: 'Data permohonan' },
        { id: 2, label: 'Lampiran' },
        { id: 3, label: 'Konfirmasi' },
    ];

    return (
        <section className="rounded-3xl border-2 border-brand/30 bg-card p-5 shadow-lg shadow-teal-900/5">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm font-extrabold">Formulir pengajuan</p>
                    <p className="text-[0.875rem] font-semibold text-brand">{surat.label}</p>
                </div>
                <Button variant="ghost" size="sm" className="h-7 px-2 text-[0.8125rem]" onClick={onBatal}>
                    <ArrowLeft aria-hidden="true" />
                    Ganti
                </Button>
            </div>

            <ol className="mt-4 flex items-center gap-1.5">
                {steps.map((item, index) => (
                    <li key={item.id} className="flex flex-1 items-center gap-1.5">
                        <span
                            className={cn(
                                'grid size-6 shrink-0 place-items-center rounded-full text-[0.8125rem] font-extrabold',
                                step >= item.id ? 'bg-brand text-brand-foreground' : 'bg-muted text-muted-foreground',
                            )}
                        >
                            {step > item.id ? <CheckCircle2 className="size-3.5" aria-hidden="true" /> : item.id}
                        </span>
                        <span
                            className={cn(
                                'hidden text-[0.8125rem] font-bold sm:block',
                                step >= item.id ? 'text-foreground' : 'text-muted-foreground',
                            )}
                        >
                            {item.label}
                        </span>
                        {index < steps.length - 1 ? (
                            <span className={cn('h-px flex-1', step > item.id ? 'bg-brand/50' : 'bg-border')} />
                        ) : null}
                    </li>
                ))}
            </ol>

            {step === 1 ? (
                <LangkahPermohonan
                    tujuan={tujuan}
                    setTujuan={setTujuan}
                    keperluan={keperluan}
                    setKeperluan={setKeperluan}
                    onNext={() => setStep(2)}
                />
            ) : null}

            {step === 2 ? (
                <LangkahLampiran
                    surat={surat}
                    lampiran={lampiran}
                    setLampiran={setLampiran}
                    submitting={submitting}
                    canSubmit={canSubmit}
                    onSubmit={submit}
                    onBack={() => setStep(1)}
                />
            ) : null}

            {step === 3 && done ? (
                <HasilPengajuan
                    surat={surat}
                    tujuan={tujuan}
                    keperluan={keperluan}
                    lampiran={lampiran}
                    onReset={onBatal}
                />
            ) : null}
        </section>
    );
}

export default PengajuanSurat;
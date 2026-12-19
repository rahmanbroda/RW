import { useState } from 'react';
import { MapPin } from 'lucide-react';
import FormAduanSisa from '@/components/warga/aduan/form-aduan-sisa';
import { aduanKategori, warga } from '@/data/warga';

function FormAduan() {
    const [kategori, setKategori] = useState(aduanKategori[0]);
    const [judul, setJudul] = useState('');
    const [lokasi, setLokasi] = useState('');
    const [uraian, setUraian] = useState('');
    const [foto, setFoto] = useState(null);
    const [terkirim, setTerkirim] = useState(false);

    const valid = judul.trim().length >= 5 && lokasi.trim().length >= 3 && uraian.trim().length >= 15;

    const submit = (event) => {
        event.preventDefault();
        setTerkirim(true);
        setJudul('');
        setLokasi('');
        setUraian('');
        setFoto(null);
    };

    return (
        <section className="rounded-3xl border bg-card p-5 shadow-xs">
            <p className="text-sm font-extrabold">Buat aduan baru</p>
            <p className="mt-0.5 text-[0.875rem] text-muted-foreground">
                Laporan diteruskan ke pengurus {warga.rt} atau RW sesuai kewenangan wilayah.
            </p>

            <form className="mt-4 space-y-3" onSubmit={submit}>
                <div className="space-y-1">
                    <label htmlFor="aduan-kategori" className="text-[0.8125rem] font-bold text-foreground/80">
                        Kategori masalah
                    </label>
                    <select
                        id="aduan-kategori"
                        value={kategori}
                        onChange={(event) => setKategori(event.target.value)}
                        className="h-9 w-full rounded-md border border-input bg-transparent px-2.5 text-xs shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
                    >
                        {aduanKategori.map((item) => (
                            <option key={item}>{item}</option>
                        ))}
                    </select>
                </div>

                <div className="space-y-1">
                    <label htmlFor="aduan-judul" className="text-[0.8125rem] font-bold text-foreground/80">
                        Judul laporan
                    </label>
                    <input
                        id="aduan-judul"
                        value={judul}
                        onChange={(event) => setJudul(event.target.value)}
                        placeholder="Contoh: Lampu jalan gang mawar padam"
                        className="h-9 w-full rounded-md border border-input bg-transparent px-2.5 text-xs shadow-xs outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
                    />
                </div>

                <div className="space-y-1">
                    <label htmlFor="aduan-lokasi" className="text-[0.8125rem] font-bold text-foreground/80">
                        Titik lokasi
                    </label>
                    <div className="relative">
                        <MapPin
                            className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
                            aria-hidden="true"
                        />
                        <input
                            id="aduan-lokasi"
                            value={lokasi}
                            onChange={(event) => setLokasi(event.target.value)}
                            placeholder="Jl. Melati III, depan No. 12"
                            className="h-9 w-full rounded-md border border-input bg-transparent pr-2.5 pl-8 text-xs shadow-xs outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
                        />
                    </div>
                </div>

                <FormAduanSisa
                    uraian={uraian}
                    setUraian={setUraian}
                    foto={foto}
                    setFoto={setFoto}
                    valid={valid}
                    terkirim={terkirim}
                />
            </form>
        </section>
    );
}

export default FormAduan;
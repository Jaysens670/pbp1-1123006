import { useState, type FormEvent } from "react";
import type { MenuPayload, MenuSize, MenuLabel, MenuKategori } from "../types/menu";
import { SIZE_OPTIONS, LABEL_OPTIONS, KATEGORI_OPTIONS } from "../types/menu";

const NIM_PREFIX = "1123006_";

interface MenuFormProps {
  initialValues?: Partial<MenuPayload>;
  onSubmit: (payload: MenuPayload) => Promise<void>;
  submitLabel: string;
}

export function MenuForm({ initialValues, onSubmit, submitLabel }: MenuFormProps) {
  const [nama, setNama] = useState(initialValues?.nama ?? "");
  const [deskripsi, setDeskripsi] = useState(initialValues?.deskripsi ?? "");
  const [harga, setHarga] = useState(String(initialValues?.harga ?? ""));
  const [size, setSize] = useState<MenuSize>(initialValues?.size ?? "small");
  const [label, setLabel] = useState<MenuLabel>(initialValues?.label ?? "halal");
  const [kategori, setKategori] = useState<MenuKategori>(initialValues?.kategori ?? "makanan");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  function validate(): boolean {
    const next: Record<string, string> = {};
    const namaTrim = nama.trim();
    if (!namaTrim) next.nama = "Nama wajib diisi.";
    else if (!namaTrim.toLowerCase().startsWith(NIM_PREFIX.toLowerCase()))
      next.nama = `Nama harus diawali dengan NIM, contoh: ${NIM_PREFIX}Nama Menu`;
    if (!deskripsi.trim()) next.deskripsi = "Deskripsi wajib diisi.";
    const h = Number(harga);
    if (Number.isNaN(h) || h < 0) next.harga = "Harga harus angka positif.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setErrors({});
    try {
      let namaFinal = nama.trim();
      if (!namaFinal.toLowerCase().startsWith(NIM_PREFIX.toLowerCase()))
        namaFinal = NIM_PREFIX + namaFinal;
      await onSubmit({
        nama: namaFinal,
        deskripsi: deskripsi.trim(),
        harga: Number(harga),
        size,
        label,
        kategori,
      });
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : "Gagal menyimpan menu." });
    } finally {
      setSubmitting(false);
    }
  }

  const labelDisplay: Record<MenuLabel, string> = {
    vegan: "Vegan",
    gluten_free: "Gluten-Free",
    halal: "Halal",
    low_cal: "Low Calorie",
  };
  const kategoriDisplay: Record<MenuKategori, string> = {
    makanan: "Makanan",
    minuman: "Minuman",
  };

  return (
    <form className="form form-mockup" onSubmit={handleSubmit}>
      {errors.form && (
        <div className="alert alert-error" role="alert">
          {errors.form}
        </div>
      )}
      <div className="form-grid">
        <div className="form-row">
          <label className="form-label" htmlFor="menu-nama">
            Nama Menu
          </label>
          <input
            id="menu-nama"
            className="form-input"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder={`${NIM_PREFIX}Nama Menu`}
            autoComplete="off"
          />
          {errors.nama && <span className="form-error">{errors.nama}</span>}
        </div>
        <div className="form-row">
          <label className="form-label" htmlFor="menu-deskripsi">
            Deskripsi
          </label>
          <textarea
            id="menu-deskripsi"
            className="form-textarea form-textarea-inline"
            value={deskripsi}
            onChange={(e) => setDeskripsi(e.target.value)}
            placeholder="Deskripsi menu"
          />
          {errors.deskripsi && <span className="form-error">{errors.deskripsi}</span>}
        </div>
        <div className="form-row">
          <label className="form-label" htmlFor="menu-harga">
            Harga
          </label>
          <input
            id="menu-harga"
            type="number"
            min={0}
            className="form-input"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            placeholder="0"
          />
          {errors.harga && <span className="form-error">{errors.harga}</span>}
        </div>
        <div className="form-row">
          <label className="form-label" htmlFor="menu-kategori">
            Makanan / Minuman
          </label>
          <select
            id="menu-kategori"
            className="form-select"
            value={kategori}
            onChange={(e) => setKategori(e.target.value as MenuKategori)}
          >
            {KATEGORI_OPTIONS.map((k) => (
              <option key={k} value={k}>
                {kategoriDisplay[k]}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="form-row">
        <label className="form-label" htmlFor="menu-size">
          Size
        </label>
        <span className="form-helper">Small / Large / Medium</span>
        <select
          id="menu-size"
          className="form-select"
          value={size}
          onChange={(e) => setSize(e.target.value as MenuSize)}
        >
          {SIZE_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div className="form-row">
        <label className="form-label" htmlFor="menu-label">
          Label
        </label>
        <span className="form-helper">Vegan / Gluten-Free / Halal / Low Calorie</span>
        <select
          id="menu-label"
          className="form-select"
          value={label}
          onChange={(e) => setLabel(e.target.value as MenuLabel)}
        >
          {LABEL_OPTIONS.map((l) => (
            <option key={l} value={l}>
              {labelDisplay[l]}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" className="button button-primary button-submit" disabled={submitting}>
        {submitting ? "Menyimpan..." : submitLabel}
      </button>
    </form>
  );
}

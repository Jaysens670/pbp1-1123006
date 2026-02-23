import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchMenuById, updateMenu } from "../api/menuApi";
import type { Menu, MenuPayload } from "../types/menu";
import { MenuForm } from "../components/MenuForm";

export function UpdateMenu() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [menu, setMenu] = useState<Menu | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setNotFound(true);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setNotFound(false);
    fetchMenuById(id)
      .then((data) => {
        if (!cancelled) setMenu(data);
      })
      .catch(() => {
        if (!cancelled) {
          setNotFound(true);
          setMenu(null);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleSubmit(payload: MenuPayload) {
    if (!id) return;
    await updateMenu(id, payload);
    navigate("/");
  }

  if (loading) {
    return (
      <div className="container">
        <div className="card">
          <p className="status-text">Memuat data menu...</p>
        </div>
      </div>
    );
  }

  if (notFound || !menu) {
    return (
      <div className="container">
        <div className="card">
          <div className="alert alert-error" role="alert">
            Data menu tidak ditemukan.
          </div>
          <button type="button" className="button button-outline" onClick={() => navigate("/")}>
            Kembali ke List Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="page-title page-title-form">UPDATE MENU</h1>
      <div className="card card-update-preview">
        <div className="update-preview">
          <div className="update-preview-row">
            <strong>{menu.nama}</strong>
            <span className="menu-price">Rp {menu.harga.toLocaleString("id-ID")}</span>
          </div>
          <p className="menu-description">{menu.deskripsi}</p>
          <div className="update-preview-row">
            <span className="badge badge-muted">{menu.kategori}</span>
            <span className="badge">{menu.size}</span>
            <span className="badge">{menu.label}</span>
          </div>
        </div>
      </div>
      <div className="card">
        <MenuForm
          initialValues={{
            nama: menu.nama,
            deskripsi: menu.deskripsi,
            harga: menu.harga,
            size: menu.size,
            label: menu.label,
            kategori: menu.kategori,
          }}
          onSubmit={handleSubmit}
          submitLabel="Update Menu"
        />
      </div>
    </div>
  );
}

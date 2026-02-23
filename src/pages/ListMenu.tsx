import { useEffect, useState } from "react";
import { fetchListMenu, deleteMenu } from "../api/menuApi";
import type { Menu } from "../types/menu";
import { MenuCard } from "../components/MenuCard";

export function ListMenu() {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchListMenu();
      setMenus(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal memuat daftar menu.");
      setMenus([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id: number) {
    if (!window.confirm("Yakin ingin menghapus menu ini?")) return;
    setDeletingId(id);
    try {
      await deleteMenu(id);
      setMenus((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Gagal menghapus menu.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="container">
      <h1 className="page-title page-title-list">List Menu</h1>
      <div className="card card-list">
        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}
        {loading ? (
          <p className="status-text">Memuat menu...</p>
        ) : menus.length === 0 ? (
          <div className="empty-state">Belum ada menu. Silakan tambah menu baru.</div>
        ) : (
          <div className="menu-grid">
            {menus.map((menu) => (
              <MenuCard
                key={menu.id}
                menu={menu}
                onDelete={handleDelete}
                isDeleting={deletingId === menu.id}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

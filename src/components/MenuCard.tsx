import type { Menu } from "../types/menu";
import { Link } from "react-router-dom";

interface MenuCardProps {
  menu: Menu;
  onDelete: (id: number) => void;
  isDeleting?: boolean;
}

export function MenuCard({ menu, onDelete, isDeleting }: MenuCardProps) {
  return (
    <article className="menu-card menu-card-mockup">
      <h3 className="menu-name">{menu.nama}</h3>
      <p className="menu-description">{menu.deskripsi}</p>
      <div className="menu-card-footer">
        <span className="menu-price">Rp {menu.harga.toLocaleString("id-ID")}</span>
        <div className="menu-card-actions">
          <Link to={`/update/${menu.id}`} className="button button-outline">
            Update
          </Link>
          <button
            type="button"
            className="button button-danger"
            onClick={() => onDelete(menu.id)}
            disabled={isDeleting}
          >
            Hapus
          </button>
        </div>
      </div>
    </article>
  );
}

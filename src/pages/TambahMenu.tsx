import { useNavigate } from "react-router-dom";
import { createMenu } from "../api/menuApi";
import { MenuForm } from "../components/MenuForm";

export function TambahMenu() {
  const navigate = useNavigate();

  async function handleSubmit(payload: Parameters<typeof createMenu>[0]) {
    await createMenu(payload);
    navigate("/");
  }

  return (
    <div className="container">
      <h1 className="page-title page-title-form">Tambah Menu Baru</h1>
      <div className="card">
        <MenuForm onSubmit={handleSubmit} submitLabel="Simpan Menu" />
      </div>
    </div>
  );
}

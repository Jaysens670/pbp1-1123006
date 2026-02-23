import { Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { ListMenu } from "./pages/ListMenu";
import { TambahMenu } from "./pages/TambahMenu";
import { UpdateMenu } from "./pages/UpdateMenu";

export function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<ListMenu />} />
          <Route path="/tambah" element={<TambahMenu />} />
          <Route path="/update/:id" element={<UpdateMenu />} />
        </Routes>
      </main>
    </div>
  );
}

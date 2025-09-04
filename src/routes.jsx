import { BrowserRouter, Routes, Route } from "react-router-dom";
import ItemsListPage from "./pages/ItemsListPage.jsx";
import ItemDetailPage from "./pages/ItemDetailPage.jsx";
import ItemFormPage from "./pages/ItemFormPage.jsx";

export default function AppRoutes({ items, setItems }) {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ItemsListPage items={items} />} />
        <Route path="/items/new" element={<ItemFormPage items={items} setItems={setItems} />} />
        <Route path="/items/:id" element={<ItemDetailPage items={items} setItems={setItems} />} />
        <Route path="/items/:id/edit" element={<ItemFormPage items={items} setItems={setItems} />} />
        <Route path="*" element={<ItemsListPage items={items} />} />
      </Routes>
    </BrowserRouter>
  );
}

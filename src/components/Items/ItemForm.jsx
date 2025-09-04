import { useState } from "react";

export default function ItemForm({ initial = {}, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    name: initial.name ?? "",
    description: initial.description ?? "",
    price: initial.price ?? 0,
    imageUrl: initial.imageUrl ?? ""
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === "price" ? Number(value) : value }));
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit?.(form); }}>
      <label>이름<input name="name" value={form.name} onChange={handleChange} required /></label>
      <label>설명<textarea name="description" value={form.description} onChange={handleChange} /></label>
      <label>가격<input type="number" name="price" value={form.price} onChange={handleChange} min={0} /></label>
      <div>
        <button type="submit">저장</button>
        <button type="button" onClick={onCancel}>취소</button>
      </div>
    </form>
  );
}
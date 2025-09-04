//App.jsx
import { useState } from "react";
import AppRoutes from "./routes";
import { mockItems } from "./Data/MockItems"; 
export default function App() {
  const [items, setItems] = useState(mockItems);
  return (
    <div style={{ maxWidth: 1080, margin: "0 auto" }}>
      <AppRoutes items={items} setItems={setItems} />
    </div>
  );
}

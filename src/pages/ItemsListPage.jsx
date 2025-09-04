// src/pages/ItemsListPage.jsx
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import ItemCard from "../components/Items/ItemCard.jsx";

export default function ItemsListPage({ items }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter(i => i.name.toLowerCase().includes(q)) : items;
  }, [items, query]);

  return (
    <section>
      <header>
        <h1>아이템 List</h1>
        <div>
          <input
            placeholder="검색..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button onClick={() => navigate("/items/new")}>아이템 추가</button>
        </div>
      </header>

      {}
      <Grid4>
        {filtered.map(item => (
          <ItemCard
            key={item.id}
            item={item}
            onClick={() => navigate(`/items/${item.id}`)}
          />
        ))}
      </Grid4>
    </section>
  );
}


const Grid4 = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;

  /* 선택: 화면 좁을 때 자동 줄이기 */
  @media (max-width: 1200px) { grid-template-columns: repeat(3, 1fr); }
  @media (max-width: 900px)  { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 600px)  { grid-template-columns: 1fr; }
`;

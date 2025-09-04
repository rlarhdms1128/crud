// src/pages/ItemFormPage.jsx
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import PageHeader from "../components/Ui/PageHeader.jsx";
import ItemForm from "../components/Items/ItemForm.jsx"; // default import

export default function ItemFormPage({ items, setItems }) {
  const { id } = useParams();
  const nav = useNavigate();
  const isEdit = Boolean(id);
  const initial = isEdit ? items.find((x) => String(x.id) === String(id)) : undefined;

  const handleSubmit = (data) => {
    if (isEdit) {
      setItems(items.map((x) => (String(x.id) === String(id) ? { ...x, ...data } : x)));
      alert("성공적으로 수정했습니다. (목업)");
      nav(`/items/${id}`);
    } else {
      const nextId = items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1;
      const created = { id: nextId, ...data };
      setItems([...items, created]);
      alert("성공적으로 생성했습니다. (목업)");
      nav(`/items/${created.id}`);
    }
  };

  return (
    <Wrap>
      <PageHeader title={isEdit ? "아이템 수정" : "아이템 생성"} />
      <ItemForm
        initial={initial}
        onSubmit={handleSubmit}
        onCancel={() => (isEdit ? nav(`/items/${id}`) : nav("/"))}
      />
    </Wrap>
  );
}

const Wrap = styled.section`
  padding: 16px;
`;

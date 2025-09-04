import { Link, useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import PageHeader from "../components/Ui/PageHeader.jsx";
import { DangerButton, GhostButton } from "../components/Ui/Button.jsx";

export default function ItemDetailPage({ items, setItems }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const item = items.find((x) => String(x.id) === String(id));

  if (!item) {
    return (
      <Wrap>
        <PageHeader title="아이템 상세" />
        <p>존재하지 않는 아이템입니다.</p>
        <Link to="/">← 목록으로</Link>
      </Wrap>
    );
  }

  const handleDelete = () => {
    if (!confirm("삭제하시겠습니까?")) return;
    setItems(items.filter((x) => x.id !== item.id));
    alert("성공적으로 삭제했습니다. (목업)");
    navigate("/");
  };

  return (
    <Wrap>
      <PageHeader
        title="아이템 상세"
        right={
          <>
            <GhostButton onClick={() => navigate(`/items/${item.id}/edit`)}>수정</GhostButton>
            <DangerButton onClick={handleDelete}>삭제</DangerButton>
          </>
        }
      />

      <Grid>
        <Thumb>
          {item.imageUrl ? <img src={item.imageUrl} alt={item.name} /> : "No Image"}
        </Thumb>
        <Info>
          <h2>{item.name}</h2>
          <Desc>{item.description || "-"}</Desc>
          <Price>₩ {Intl.NumberFormat().format(item.price)}</Price>
          <Back to="/">← 목록으로</Back>
        </Info>
      </Grid>
    </Wrap>
  );
}

/* styles */
const Wrap = styled.section`padding: 16px;`;
const Grid = styled.div`
  display: grid; grid-template-columns: 200px 1fr; gap: 16px; align-items: start;
  @media (max-width: 640px){ grid-template-columns: 1fr; }
`;
const Thumb = styled.div`
  width: 100%; aspect-ratio: 1/1; background: #f3f5fa; border-radius: 12px;
  display: grid; place-items: center; color: #8a93a8; overflow: hidden;
  img { width: 100%; height: 100%; object-fit: cover; }
`;
const Info = styled.div`display: flex; flex-direction: column; gap: 8px;`;
const Desc = styled.p`margin: 0; color: #475166;`;
const Price = styled.div`margin-top: 6px; font-weight: 700;`;
const Back = styled(Link)`margin-top: 8px; color: #365490; text-decoration: none;`;

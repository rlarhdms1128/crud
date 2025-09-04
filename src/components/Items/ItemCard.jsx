export default function ItemCard({ item, onClick }) {
  return (
    <article role="button" onClick={onClick}>
      <div aria-hidden="true" style={{ aspectRatio: '16/9', background: '#eee' }} />
      <div>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <strong>{Intl.NumberFormat().format(item.price)}원</strong>
      </div>
    </article>
  ); 
}
import styled from "styled-components";

export default function PageHeader({ title, right }) {
  return (
    <Head>
      <h1>{title}</h1>
      <div>{right}</div>
    </Head>
  );
}

const Head = styled.header`
  display: flex; align-items: center; justify-content: space-between;
  padding: 12px 0; border-bottom: 1px solid #eef1f6; margin-bottom: 16px;
  h1 { margin: 0; font-size: 20px; color: #1f2a44; }
`;

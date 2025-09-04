import styled from "styled-components";

const Btn = styled.button`
  cursor: pointer;
  border-radius: 10px;
  padding: 10px 14px;
  font-weight: 600;
  border: 1px solid transparent;
`;

export const PrimaryButton = styled(Btn)`
  background: #365490; color: #fff;
`;

export const GhostButton = styled(Btn)`
  background: #fff; color: #365490; border-color: #d7dbe6;
`;

export const DangerButton = styled(Btn)`
  background: #e14b4b; color: #fff;
`;

export default PrimaryButton; // 있어도 무방. 쓰지 않으면 삭제해도 됨.

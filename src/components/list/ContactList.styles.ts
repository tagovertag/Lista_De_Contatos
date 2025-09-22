import styled from "styled-components";

export const List = styled.ul`
  list-style: none;
  padding: 0;
  max-width: 400px;
`;

export const ListItem = styled.li`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px;
  border: 1px solid #ddd;
  margin-bottom: 8px;
  border-radius: 6px;
`;

export const Info = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Actions = styled.div`
  display: flex;
  gap: 8px;
`;

export const Button = styled.button`
  padding: 6px 10px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  color: white;

  &.edit {
    background-color: #28a745;

    &:hover {
      background-color: #1e7e34;
    }
  }

  &.delete {
    background-color: #dc3545;

    &:hover {
      background-color: #a71d2a;
    }
  }
`;

import styled from 'styled-components'

export const SearchFormContainer = styled.div`
  div:first-child {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 0.5rem 0.725rem;

    strong {
      font-size: 1.125rem;
    }
    span {
      font-size: 0.875rem;
    }
  }
`

export const SearchBar = styled.div`
  display: flex;

  input {
    flex: 1;
    border-radius: 6px;
    border: 1px solid ${(props) => props.theme['base-border']};
    background: ${(props) => props.theme['base-input']};
    padding: 1rem;
    color: ${(props) => props.theme['base-text']};

      &::placeholder {
        color: ${(props) => props.theme['base-label']};
    }
  }
`

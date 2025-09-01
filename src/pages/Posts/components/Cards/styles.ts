import styled from 'styled-components'

export const CardsContainer = styled.main`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  padding: 3rem 0 3rem 0;
  gap: 2rem;
`

export const SingleCard = styled.div`
  background: ${(props) => props.theme['base-post']};
  border-radius: 10px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  
  div:first-child {
    display: flex;
    align-items: baseline;
    justify-content: space-between;

    a {
      max-width: 80%;
    }

    strong:first-child {
      font-size: 1.5rem;
      color: ${(props) => props.theme['base-title']};
    }

    a:link {
      text-decoration: none;
    }
  }

  div:last-child {
    color: ${(props) => props.theme['base-text']};
    padding: 1.25rem 0.375rem 2rem 0;
    max-height: 12rem;
    overflow: hidden;
    position: relative;

    p {
    line-height: 1.6;
    font-size: 0.875rem;
    margin-bottom: 1rem;
  }

    img {
      display: none; 
    }

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      height: 3rem;
      width: 100%;
      background: linear-gradient(to bottom, transparent, ${(props) => props.theme['base-post']});
    }
  }
`

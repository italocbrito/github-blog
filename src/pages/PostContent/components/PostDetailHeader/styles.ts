import styled from 'styled-components'

export const DetailContainer = styled.section`
  width: 100%;
  margin: 0 auto;
  max-width: 1000px;
  margin-top: -5rem;
`
export const DetailCard = styled.div`
  background: ${(props) => props.theme['base-profile']};
  border-radius: 6px;
  padding: 2.5rem;
`

export const DetailLinks = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 0 1.25rem 0;

  div {
    color: ${(props) => props.theme.blue};
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  a {
    text-decoration: none;
    color: ${(props) => props.theme.blue};
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`

export const DetailTitle = styled.div`
    font-size: 1.5rem;
    color: ${(props) => props.theme['base-title']};
`

export const DetailFooter = styled.div`
    padding: 0.5rem 0 0 0;
    color: ${(props) => props.theme['base-subtitle']};

    display: flex;
    gap: 1.5rem;

    > div {
      display: flex;
      align-items: center;
      gap: 0.5rem;

      > svg {
        color: ${(props) => props.theme['base-label']};
        font-size: 1.125rem;
      }
    }
`

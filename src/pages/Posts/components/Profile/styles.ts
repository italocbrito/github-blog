import styled from 'styled-components'

export const ProfileContainer = styled.section`
  width: 100%;
  margin: 0 auto;
  max-width: 1000px;
  margin-top: -5rem;
`

export const ProfileCard = styled.div`
  background: ${(props) => props.theme['base-profile']};
  border-radius: 6px;
  padding: 2.5rem;
`

export const ProfileDivider = styled.div`
  display: flex;

  img {
    width: 148px;
    border-radius: 8px;
  }

`
export const ProfileContent = styled.div`
  padding: 0 0 0 2rem;
  width: 100%;

  display: flex;
  flex-direction: column;
  height: 100%

  span {
    color: ${(props) => props.theme['base-text']};
  }
`
export const ProfileTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 0 0.5rem 0;

  a:visited {
    color: ${(props) => props.theme.blue};
  }

  > strong {
    font-size: 1.5rem;
    color: ${(props) => props.theme['base-title']};
  }

  a:first-child {
    color: ${(props) => props.theme.blue};
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`

export const ProfileFooter = styled.div`
    margin-top: auto; 
    padding: 1.5rem 0 0 0;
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

import styled from 'styled-components'

export const PostContentContainer = styled.main`
  width: 100%;
  max-width: 1000px;
  margin: 0 auto 0;
  padding: 2.5rem 2rem;

  p {
    margin: 1rem 0;
    line-height: 1.6;
  }

  h1, h2, h3, h4, h5, h6 {
    margin-top: 2rem;
    margin-bottom: 1rem;
  }

  br {
    display: inline;
  }

  img {
    max-width: 100%;
    height: auto;
    display: block;
    margin: 1.5rem 0;
  }
`

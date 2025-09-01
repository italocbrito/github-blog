import styled from 'styled-components'

import headerBanner from '../../assets/header-cover.svg'

export const HeaderContainer = styled.header`
  width: 100%;
  margin: 0 auto;
  
  background-image: url(${headerBanner});
  background-repeat: no-repeat;
  background-size: cover;
  height: 296px;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    margin-top: -5rem;
  }
`

import {
  ProfileCard,
  ProfileContainer,
  ProfileContent,
  ProfileDivider,
  ProfileFooter,
  ProfileTitle,
} from './styles'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBuilding,
  faUserGroup,
  faArrowUpRightFromSquare,
} from '@fortawesome/free-solid-svg-icons'
import { faGithub } from '@fortawesome/free-brands-svg-icons'

import { useContext } from 'react'
import { PostsContext } from '../../../../contexts/PostsContext'
import { Link } from 'react-router-dom'

export function Profile() {
  const { userInfo } = useContext(PostsContext)

  return (
    <ProfileContainer>
      <ProfileCard>
        <ProfileDivider>
          <img src={userInfo?.avatar_url} alt="" />
          <ProfileContent>
            <ProfileTitle>
              <strong>{userInfo?.name}</strong>
              <div>
                <Link to={`${userInfo?.html_url}`} target="_blank">
                  <strong>GITHUB</strong>
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
                </Link>
              </div>
            </ProfileTitle>
            <span>{userInfo?.bio}</span>
            <ProfileFooter>
              <div>
                <FontAwesomeIcon icon={faGithub} />
                <span>{userInfo?.login}</span>
              </div>
              <div>
                <FontAwesomeIcon icon={faBuilding} />
                <span>{userInfo?.location}</span>
              </div>
              <div>
                <FontAwesomeIcon icon={faUserGroup} />
                <span>{userInfo?.followers} seguidores</span>
              </div>
            </ProfileFooter>
          </ProfileContent>
        </ProfileDivider>
      </ProfileCard>
    </ProfileContainer>
  )
}

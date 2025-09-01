import { faGithub } from '@fortawesome/free-brands-svg-icons'
import {
  DetailCard,
  DetailContainer,
  DetailFooter,
  DetailLinks,
  DetailTitle,
} from './styles'
import {
  faArrowUpRightFromSquare,
  faCalendarDay,
  faChevronLeft,
  faComment,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from 'react-router-dom'
import { formatRelativeDate } from '../../../../lib/date'

interface PostDetailHeaderProps {
  post: {
    title: string
    user: { login: string }
    html_url: string
    comments: number
    created_at: string
  }
}

export function PostDetailHeader({ post }: PostDetailHeaderProps) {
  return (
    <DetailContainer>
      <DetailCard>
        <DetailLinks>
          <div>
            <Link to="/">
              <FontAwesomeIcon icon={faChevronLeft} />
              <span>VOLTAR</span>
            </Link>
          </div>
          <div>
            <Link to={post.html_url} target="_blank">
              <span>VER NO GITHUB</span>
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
            </Link>
          </div>
        </DetailLinks>

        <DetailTitle>
          <span>{post.title}</span>
        </DetailTitle>

        <DetailFooter>
          <div>
            <FontAwesomeIcon icon={faGithub} />
            <span>{post.user.login}</span>
          </div>
          <div>
            <FontAwesomeIcon icon={faCalendarDay} />
            <span>{formatRelativeDate(post.created_at)}</span>
          </div>
          <div>
            <FontAwesomeIcon icon={faComment} />
            <span>{post.comments} comentários</span>
          </div>
        </DetailFooter>
      </DetailCard>
    </DetailContainer>
  )
}

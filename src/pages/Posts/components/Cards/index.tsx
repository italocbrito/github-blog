import { Link } from 'react-router-dom'
import { CardsContainer, SingleCard } from './styles'
import { useContext } from 'react'
import { PostsContext } from '../../../../contexts/PostsContext'
import { formatRelativeDate } from '../../../../lib/date'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkBreaks from 'remark-breaks'

export function Cards() {
  const { postsData, searchText } = useContext(PostsContext)

  const filteredPosts = postsData?.items.filter((post) =>
    post.title.toLowerCase().includes(searchText.toLowerCase())
  )

  return (
    <CardsContainer>
      {filteredPosts?.map((post) => (
        <SingleCard key={post.id}>
          <div>
            <Link to={`/post/${post.id}`}>
              <strong>{post.title}</strong>
            </Link>
            <span>{formatRelativeDate(post.created_at)}</span>
          </div>
          <div>
            <Markdown remarkPlugins={[remarkGfm, remarkBreaks]}>
              {post.body}
            </Markdown>
          </div>
        </SingleCard>
      ))}
    </CardsContainer>
  )
}

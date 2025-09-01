import { useParams } from 'react-router-dom'
import { PostDetailHeader } from './components/PostDetailHeader'
import { PostContentContainer } from './styles'
import { useContext } from 'react'
import { PostsContext } from '../../contexts/PostsContext'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkBreaks from 'remark-breaks'

export function PostContent() {
  const { detailId } = useParams<{ detailId: string }>()
  const { postsData } = useContext(PostsContext)

  const post = postsData?.items.find((item) => item.id.toString() === detailId)

  if (!post) {
    return <p>Post não encontrado</p>
  }

  return (
    <div>
      <PostDetailHeader post={post} />
      <PostContentContainer>
        <Markdown remarkPlugins={[remarkGfm, remarkBreaks]}>
          {post.body}
        </Markdown>
      </PostContentContainer>
    </div>
  )
}

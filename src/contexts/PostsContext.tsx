import {
  createContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { api } from '../lib/axios'

interface GitHubIssueItem {
  id: number
  body: string
  url: string
  title: string
  comments: number
  html_url: string
  created_at: string
  user: {
    id: number
    login: string
  }
}

interface PostUserInfo {
  id: number
  login: string
}

interface Post {
  id: number
  body: string
  url: string
  title: string
  comments: number
  html_url: string
  created_at: string
  user: PostUserInfo
}

interface PostsData {
  items: Post[]
  totalCount: number
}

interface UserInfo {
  login: string
  name: string
  bio: string
  followers: number
  html_url: string
  location: string
  avatar_url: string
}

interface PostContextType {
  postsData: PostsData | null
  userInfo: UserInfo | null
  searchText: string
  setSearchText: (text: string) => void
}

interface PostsProviderProps {
  children: ReactNode
}

export const PostsContext = createContext({} as PostContextType)

export function PostsProvider({ children }: PostsProviderProps) {
  const [postsData, setPostsData] = useState<PostsData | null>(null)
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [searchText, setSearchText] = useState('')

  const fetchUserInfo = useCallback(async () => {
    try {
      const response = await api.get('/users/italocbrito')
      setUserInfo(response.data)
    } catch (error) {
      console.error('Falha em obter dados do usuário', error)
      setUserInfo(null)
    }
  }, [])

  const fetchPosts = useCallback(async () => {
    try {
      const response = await api.get(
        '/search/issues?q=repo:italocbrito/github-blog+type:issue+author:italocbrito'
      )

      const formattedPosts = response.data.items.map(
        (item: GitHubIssueItem): Post => ({
          id: item.id,
          body: item.body,
          url: item.url,
          title: item.title,
          html_url: item.html_url,
          comments: item.comments,
          created_at: item.created_at,
          user: {
            id: item.user.id,
            login: item.user.login,
          },
        })
      )

      setPostsData({
        items: formattedPosts,
        totalCount: response.data.total_count,
      })
    } catch (error) {
      console.error('Falha em obter posts do usuário', error)
      setPostsData(null)
    }
  }, [])

  useEffect(() => {
    fetchPosts()
    fetchUserInfo()
  }, [fetchUserInfo, fetchPosts])

  return (
    <PostsContext.Provider
      value={{ userInfo, postsData, searchText, setSearchText }}
    >
      {children}
    </PostsContext.Provider>
  )
}

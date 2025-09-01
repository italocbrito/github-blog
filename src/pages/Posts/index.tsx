import { Cards } from './components/Cards'
import { Profile } from './components/Profile'
import { SearchForm } from './components/SearchForm'
import { PostsContainer } from './styles'

export function Posts() {
  return (
    <div>
      <Profile />

      <PostsContainer>
        <SearchForm />
        <Cards />
      </PostsContainer>
    </div>
  )
}

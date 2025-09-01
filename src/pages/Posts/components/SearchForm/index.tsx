import { useContext } from 'react'
import { SearchBar, SearchFormContainer } from './styles'
import { PostsContext } from '../../../../contexts/PostsContext'

export function SearchForm() {
  const { postsData, searchText, setSearchText } = useContext(PostsContext)

  return (
    <SearchFormContainer>
      <div>
        <strong>Publicações</strong>
        <span>
          {postsData?.totalCount ?? postsData?.totalCount} publicações
        </span>
      </div>
      <SearchBar>
        <input
          type="text"
          placeholder="Buscar conteúdo"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </SearchBar>
    </SearchFormContainer>
  )
}

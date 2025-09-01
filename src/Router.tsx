import { Route, Routes } from 'react-router-dom'
import { DefaultLayout } from './layouts/DefaultLayout'
import { Posts } from './pages/Posts'
import { PostContent } from './pages/PostContent'

export function Router() {
  return (
    <Routes>
      <Route path="/" element={<DefaultLayout />}>
        <Route path="/" element={<Posts />} />
        <Route path="/post/:detailId" element={<PostContent />} />
      </Route>
    </Routes>
  )
}

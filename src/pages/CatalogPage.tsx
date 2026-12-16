import { useParams } from 'react-router'
import PageFrame from '../components/PageFrame'
import ApiProductList from '../components/ApiProductList'

export default function CatalogPage({ search = false }: { search?: boolean }) {
  const { name } = useParams()
  return <PageFrame title={name || (search ? 'Tìm kiếm' : 'Tất cả xe')}>
    <ApiProductList />
  </PageFrame>
}

import { useEffect, useState } from "react"
import { getArtworks } from "./services/getArtworks"
import type { ApiDataState } from "./types/data"
import Table from "./components/Table"

const App = () => {

  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true);
  const [apiData, setApiData] = useState<ApiDataState>({
    data: [],
    totalRecords: 0,
    rowsLimit: 0,
    offset: 0
  })

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      try {
        const res = await getArtworks(currentPage)
        setApiData({
          data: res.data,
          totalRecords: res.pagination.total,
          rowsLimit: res.pagination.limit,
          offset: res.pagination.offset
        })
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [currentPage])

  return (
    <main>
      <div>
        <Table apiData={apiData} setCurrentPage={setCurrentPage} loading={loading} />
      </div>
    </main>
  )
}

export default App
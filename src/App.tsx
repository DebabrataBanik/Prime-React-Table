import { useEffect, useState } from "react"
import { getArtworks } from "./services/getArtworks"
import type { ArtworkData } from "./types/data"
import Table from "./components/Table"

const App = () => {

  const [currentPage, setCurrentPage] = useState(1)
  const [data, setData] = useState<ArtworkData[]>([])
  const [loading, setLoading] = useState(true);
  const [totalRecords, setTotalRecords] = useState(0)
  const [rowsLimit, setRowsLimit] = useState(0)
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    async function fetchData() {
      setLoading(true)
      try {
        const res = await getArtworks(currentPage)
        setData(res.data)
        setTotalRecords(res.pagination.total)
        setRowsLimit(res.pagination.limit)
        setOffset(res.pagination.offset)
        console.log(res)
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
        <Table data={data} totalRecords={totalRecords} setCurrentPage={setCurrentPage} rowsLimit={rowsLimit} offset={offset} loading={loading} />
      </div>
    </main>
  )
}

export default App
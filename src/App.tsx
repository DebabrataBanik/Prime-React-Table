import { useEffect, useState } from "react"
import { getArtworks } from "./services/getArtworks"
import type { ArtworkData } from "./types/data"
import Table from "./components/Table"

const App = () => {

  const [currentPage, setCurrentPage] = useState<number>(1)
  const [data, setData] = useState<ArtworkData[]>([])
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchData(){
      setLoading(true)
      try {
        const res = await getArtworks(currentPage)
        setData(res.data)
      } catch (error) {
        console.log(error)
      } finally{
        setLoading(false)
      }
    }
    fetchData()
  }, [currentPage])

  console.log(data)

  return (
    <main>
      <div className="table_content">
        <Table data={data} />
      </div>
    </main>
  )
}

export default App
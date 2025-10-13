import { Activity, useEffect, useState } from "react"
import { getArtworks } from "./services/getArtworks"
import type { ArtworkData } from "./types/data"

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

  return (
    <main>
      <Activity mode={loading ? 'hidden' : 'visible'}>
        {
          data.map(item => (
            <div key={item.title}>{item.title}</div>
          ))
        }
      </Activity>
    </main>
  )
}

export default App
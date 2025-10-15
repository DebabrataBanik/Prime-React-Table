import { useState, useMemo } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import type { ArtworkData, ApiDataState } from '../types/data';
import { Paginator, type PaginatorPageChangeEvent } from 'primereact/paginator';

interface TableProps {
  apiData: ApiDataState;
  setCurrentPage: (page: number) => void;
  loading: boolean;
}

const Table = ({ apiData: { data, totalRecords, rowsLimit, offset }, setCurrentPage, loading }: TableProps) => {

  const [selectedArtworks, setSelectedArtworks] = useState<ArtworkData[]>([])

  const handleSelection = (e : {value : ArtworkData[]}) => {
    // console.log(e.value)

    // tracking current page item ids
    const currentPageIds = data.map(item => item.id)

    // this gives us the selections from other pages
    const otherPageSelections = selectedArtworks.filter(item => !currentPageIds.includes(item.id))

    setSelectedArtworks([...otherPageSelections, ...e.value])
  }
  console.log("overall Selected", selectedArtworks)

  const onPageChange = (e: PaginatorPageChangeEvent) => {
    setCurrentPage(e.page + 1)
  }

  const currentPageSelections = useMemo(() => selectedArtworks.filter(item => data.some(d => d.id === item.id)
  ), [selectedArtworks, data]) 
  console.log(currentPageSelections)

  return (
    <div className="card">
      <DataTable
        value={data}
        loading={loading}
        selectionMode='multiple'
        selection={currentPageSelections}
        onSelectionChange={handleSelection}
        dataKey="id"
        tableStyle={{ minWidth: '50rem' }}
      >
        <Column selectionMode="multiple" headerStyle={{ width: '3rem' }}></Column>
        <Column field="title" header="Title"></Column>
        <Column field="place_of_origin" header="Place of Origin"></Column>
        <Column field="artist_display" header="Artist Display"></Column>
        <Column field="inscriptions" header="Inscriptions"></Column>
        <Column field="date_start" header="Start Date"></Column>
        <Column field="date_end" header="End Date"></Column>
      </DataTable>
      <Paginator
        first={offset}
        rows={rowsLimit}
        totalRecords={totalRecords}
        onPageChange={onPageChange}
      />
    </div>
  )
}

export default Table
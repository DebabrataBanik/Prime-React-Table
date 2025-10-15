import { useState, useMemo, useRef, useEffect, type FormEvent } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import type { ArtworkData, ApiDataState } from '../types/data';
import { Paginator, type PaginatorPageChangeEvent } from 'primereact/paginator';
import { OverlayPanel } from 'primereact/overlaypanel';
import { ChevronDown } from 'lucide-react';

interface TableProps {
  apiData: ApiDataState;
  setCurrentPage: (page: number) => void;
  loading: boolean;
}

const Table = ({ apiData: { data, totalRecords, rowsLimit, offset }, setCurrentPage, loading}: TableProps) => {

  const [selectedArtworks, setSelectedArtworks] = useState<ArtworkData[]>([])
  const overlayRef = useRef<OverlayPanel>(null);
  const [rowRange, setRowRange] = useState('')
  const [selectedRange, setSelectedRange] = useState<{start: number; end: number;} | null>(null)

  const rangeAppliedPagesRef = useRef<Set<number>>(new Set())
  const currentPage = Math.floor(offset/rowsLimit) + 1;

  useEffect(() => {
    rangeAppliedPagesRef.current.clear();
  }, [selectedRange])

  useEffect(() => {
    if(!selectedRange || data.length === 0) return;

    if(rangeAppliedPagesRef.current.has(currentPage)) return;
    
    const {start, end} = selectedRange;

    const itemsToSelect = data.filter((_, idx) => {
      const globalIdx = idx + offset;
      return globalIdx >= start && globalIdx < end;
    })

    if(itemsToSelect.length > 0){
      const currentPageIds = data.map(item => item.id)

      const otherPageSelections = selectedArtworks.filter(item => !currentPageIds.includes(item.id))

      const existingSelections = selectedArtworks.filter(item => currentPageIds.includes(item.id))

      const mergedPageSelections = [
        ...new Map(
          [...existingSelections, ...itemsToSelect].map(item => [item.id, item])
        ).values()
      ];

      setSelectedArtworks([...otherPageSelections, ...mergedPageSelections])
    }

    rangeAppliedPagesRef.current.add(currentPage);

  }, [data, offset, selectedRange, currentPage])

  const handleSelection = (e : {value : ArtworkData[]}) => {
    // console.log(e.value)

    // tracking current page item ids
    const currentPageIds = data.map(item => item.id)

    // this gives us the selections from other pages
    const otherPageSelections = selectedArtworks.filter(item => !currentPageIds.includes(item.id))

    setSelectedArtworks([...otherPageSelections, ...e.value])
  }
  // console.log("overall Selected", selectedArtworks)

  const onPageChange = (e: PaginatorPageChangeEvent) => {
    setCurrentPage(e.page + 1)
  }

  const currentPageSelections = useMemo(() => selectedArtworks.filter(item => data.some(d => d.id === item.id)
  ), [selectedArtworks, data]) 
  // console.log(currentPageSelections)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const range = +(rowRange);
    if(!range || range<=0) return; 

    setSelectedRange({
      start: offset,
      end: Math.min(offset + range, totalRecords)
    })

    setRowRange('')
    overlayRef.current?.hide()
  }

  const selectionHeaderTemplate = () => (
    <div>
      <button
        type="button"
        onClick={(e) => overlayRef.current?.toggle(e)}
      >
        <ChevronDown size={18} />
      </button>
      <OverlayPanel ref={overlayRef}>
        <form onSubmit={handleSubmit} className='overlay'>
          <input 
            type='number' 
            value={rowRange} 
            onChange={e => setRowRange(e.target.value)} placeholder='Select Rows'
          />
          <button type='submit'>Submit</button>
        </form>
      </OverlayPanel>
    </div>
  );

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
        <Column selectionMode="multiple" headerStyle={{ width: '3rem' }} ></Column>
        <Column header={selectionHeaderTemplate} headerClassName='overlay__container' />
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
import { useState} from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import type { ArtworkData } from '../types/data';

interface TableProps{
  data: ArtworkData[];
}

const Table = ({ data }: TableProps) => {

  const [selectedProducts, setSelectedProducts] = useState<ArtworkData[]>([])

  return (
    <div className="card">
        <DataTable
          value={data}
          selectionMode='multiple' 
          selection={selectedProducts} 
          onSelectionChange={(e) => setSelectedProducts(e.value)} 
          dataKey="id" 
          tableStyle={{ minWidth: '50rem' }}
          >
            <Column selectionMode="multiple" headerStyle={{ width: '3rem' }}></Column>
            <Column field="title" header="Title"></Column>
            <Column field="place_of_origin" header="Place of Origin"></Column>
            <Column field="artist_display" header="Artist Display"></Column>
            <Column field="date_start" header="Start Date"></Column>
            <Column field="date_end" header="End Date"></Column>
            <Column field="inscriptions" header="Inscriptions"></Column>
        </DataTable>
    </div>
  )
}

export default Table
import React from 'react'
import Button from '@mui/material/Button';
import { Plus,Sun ,Moon} from 'lucide-react';
import Table from './components/table/table';
import AddIcon from '@mui/icons-material/Add';
export default function App() {
  return (
    <>
    <div className='flex items-center justify-between px-[60px] py-5'>
      <div className="left">
       <h1 className='text-[#343A40] font-medium text-[34px]'>User List</h1>
      </div>
  <div className="right flex gap-10">
      <Button  sx={{backgroundColor: "#2196F3",color:"white"}} startIcon={<AddIcon/>}  variant="outlined" >New</Button>
      <div>
 <Button  sx={{backgroundColor: "#00000014",color:"black",border:"2px solid #0000001F",borderTopRightRadius:"0px",borderBottomRightRadius:"0px",borderRight:"0px"}} startIcon={<Sun/>}  variant="outlined" >Light</Button>
<Button   sx={{backgroundColor: "white",color:"#00000099",borderBottomLeftRadius:"0px",borderTopLeftRadius:"0px",borderLeft:"0px"}} variant="contained" endIcon={<Moon />}>Dark</Button>
      </div>
  </div>
    </div>
   
  <Table/>
    </>
  )
}

let api="https://6994558bfade7a9ec0f51124.mockapi.io/students"
import React, { useEffect } from 'react'
import { useState } from 'react';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import WatchLaterIcon from '@mui/icons-material/WatchLater';
import NorthIcon from '@mui/icons-material/North';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import Button from '@mui/material/Button';
import { Trash2,Pencil} from 'lucide-react';
export default function Table() {
  const [data,setData]=useState([])
  async function get() {
    try {
      let response=await fetch(api)
      let data = await response.json()
      setData(data)
    } catch (error) {
      console.error(error);
      
    }
    
  }
  async function deleteUser(id) {
  try {
    await fetch(`${api}/${id}`, {
      method: "DELETE",
    })

  
    get()
  } catch (error) {
    console.error(error)
  }
}
  useEffect(()=>{
      get()
    },[])
  return (
    <table className='w-[90%] m-auto'>
      <thead className='bg-[#F8F9FD] '>
        <th className='text-[14px] text-start py-4 pl-2'><PersonIcon sx={{color:"#40464C"}} />Name</th>
        <th className='text-[14px] text-start py-4'><LockIcon sx={{color:"#40464C"}} />Город</th>
        <th className='text-[14px] text-start py-4'><WatchLaterIcon sx={{color:"#40464C"}}/> Status <NorthIcon/></th>
        <th className='text-[14px] text-start py-4' ><LocalOfferIcon sx={{color:"#40464C"}}/> Phone</th>
        <th></th>
      </thead>
      <tbody>
      {data.map((e)=>(
        <tr key={e.id} className=''>
        <td className='flex items-center gap-5 pl-2'>
          <img className='w-[54px] h-[54px] rounded-[50%]' src={e.img} alt="" />
          <div>
            <h1 className='text-[16px] text-[#40464C] font-semibold'>{e.name}</h1>
            <p className='text-[#696C71] text-[14px]'>{e.email.slice(0,10)+"..."}</p>
          </div>
        </td>
        <td className='text-[14px] text-[#40464C] font-medium'>{e.adres}</td>
        <td>{e.status?(<span className="py-[5px] px-[12px] bg-[#259323] text-white text-[12px] font-semibold">ACTIVE</span>):(<span className='py-[5px] px-[12px] bg-[#748998] text-white text-[12px] font-semibold'>INACTIVE</span>)}</td>
        <td className='text-[16px] text-[#40464C] font-semibold'>{e.phone.slice(0,11)}</td>
        <td className='flex items-center gap-2'>
        <Button variant="outlined" onClick={()=>deleteUser(e.id)} color="error"><Trash2/></Button>
       <Button variant="contained" endIcon={<Pencil />}></Button>
        </td>
        </tr>
      ))}
      </tbody>
    </table>
  )
}

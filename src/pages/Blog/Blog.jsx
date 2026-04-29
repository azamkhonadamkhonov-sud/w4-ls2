import React, { useEffect, useState } from 'react'
import Card from '../../components/Card/Card'
import axios from 'axios'
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from '@mui/material'
import { CloudUploadIcon, Search } from 'lucide-react'
import styled from '@emotion/styled'
const url='https://to-dos-api.softclub.tj/api/to-dos'

export default function Blog() {
  const [users,setUsers]=useState([])
  const [open,setOpen]=useState(false)
  const [openE,setOpenE]=useState(false)
  const [openI,setOpenI]=useState(false)
  const [description, setDescription] = useState('')
  const [img, setImg] = useState(null)
  const [name, setName] = useState('')
  const [descriptionE, setDescriptionE] = useState('')
  const [imgE, setImgE] = useState(null)
  const [nameE, setNameE] = useState('')
  const [Idx,setIdx]=useState(null)
  

async function getUser() {
  try {
    let {data}=await axios.get(url)
    setUsers(data.data)
  } catch (error) {
    console.error(error);
  }
}

async function delUser(id) {
  try {
    await axios.delete(`${url}?id=${id}`)
    getUser()
  } catch (error) {
    console.error(error);
  }
}

async function AddUser() {
    let formData = new FormData();
    formData.append("Name", name);
    formData.append("Description", description);
    formData.append("Images", img);
    try {
      await axios.post(url, formData,)
    getUser()
    setOpen(false)
    setName('')
    setDescription('')
    setImg(null)
    } catch (error) {
      console.error(error)
    }
  }

  async function putUser() {
    let upUser = {
      id: Idx,
      Name: nameE,
      Description: descriptionE,
      Images: imgE
    }
    try {
      await axios.put(`${url}?id=${Idx}`,upUser)
      getUser()
      setOpenE(false)
    } catch (error) {
      console.error(error);
    }
  }

 useEffect(() => {
    getUser()
  }, [])


  const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});


  return (
    <>
<div className='bg-black'>
  <div className='w-[90%] m-auto'>
  <div className=' pt-6 mb-6 flex items-center justify-between'>
    <h1 className='font-bold text-4xl text-white'>Blog</h1>
    <select className='text-white bg-black'>
      <option value="">All Status</option>
      <option value="">Active</option>
      <option value="">Inactive</option>
    </select>
    <div className='border border-white text-white flex items-center justify-between p-4 pt-3 pb-3'>
    <input type="text" placeholder='Search.....'/>
    <Search />
    </div>
  </div>
    <Button variant='contained' onClick={()=> setOpen(true)}>Add User</Button>
       <Dialog
        open={open}
        onClose={()=> setOpen(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">
          {"Add Todo Item"}
        </DialogTitle>
        <DialogContent >
          <div>
          <Button
      component="label"
      role={undefined}
      variant="contained"
      tabIndex={-1}
      startIcon={<CloudUploadIcon />}
    >
      Upload files
      <VisuallyHiddenInput
        type="file"
        onChange={(event) => setImg(event.target.files[0])}
        multiple
      />
    </Button>
    </div>
          <TextField label="Name" variant="outlined" onChange={(e)=>setName(e.target.value)}/>
          <TextField label="Description" variant="outlined" onChange={(e)=>setDescription(e.target.value)}/>
        </DialogContent>
        <DialogActions>
          <Button onClick={()=> setOpen(false)} autoFocus>
            Disagree
          </Button>
          <Button onClick={AddUser}>Save</Button>
        </DialogActions>
      </Dialog>
    <div className='flex items-center justify-between w-[80%] m-auto mt-8 pb-8 flex-wrap'>
      {users.map((el)=>(
        <div key={el.id} className='lg:w-[30%] md:w-[48%]  mt-6 mb-6 '>
        <Card
      setOpen={setOpen}
      setOpenE={setOpenE}
      setOpenI={setOpenI}
      delUser={()=>delUser(el.id)}
      des={el.description}
      img={el.images}
      name={el.name}
      setNameE={setNameE}
      setImgE={setImgE}
      setDescriptionE={setDescriptionE}
      idx={setIdx}
      id={el.id}
      />
      </div>
    ))}
    </div>
    <Dialog
        open={openE}
        onClose={()=> setOpenE(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">
          {"Edit Modal"}
        </DialogTitle>
        <DialogContent >
          <TextField value={imgE} label="img" variant="outlined" onChange={(e)=>setImgE(e.target.value)}/>
          <TextField value={nameE} label="Name" variant="outlined" onChange={(e)=>setNameE(e.target.value)}/>
          <TextField value={descriptionE} label="Description" variant="outlined" onChange={(e)=>setDescriptionE(e.target.value)}/>
        </DialogContent>
        <DialogActions>
          <Button onClick={()=> setOpenE(false)} autoFocus>
            Disagree
          </Button>
          <Button onClick={putUser}>Save</Button>
        </DialogActions>
      </Dialog>
    </div>
    </div>
    </>
  )
}

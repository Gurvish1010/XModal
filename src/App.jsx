import React,{ useState } from 'react'
import './App.css'

function App() {
  const [open, setOpen] = useState(false)
  const[formData,setFormData]=useState({
    username: '',
    email: '',
    phone: '',
    dob: ''})

  const change=(e)=>{
    const {id,value}=e.target
    setFormData({...formData, [id]: value})
  }

  const submit=(e)=>{
    e.preventDefault()
    
    if(!formData.email.includes('@')){
      alert("Invalid email. Please check your email address.")
      return
    }  
    if(formData.phone.length!==10||isNaN(formData.phone)){
      alert("Invalid phone number. Please enter a 10-digit phone number.")
      return
    }

    const today=new Date()
    const inpDate=new Date(formData.dob)
    //reset
    today.setHours(0,0,0,0)

    if(inpDate>today){
      alert("Invalid date of birth. Date of birth cannot be in the future.")
      return  
    }
    setFormData({username: '',email: '',phone: '',dob: ''})
    setOpen(false)

  }

  const click=(e)=>{
    if(e.target.className==='modal'){
      setOpen(false)
    }
  }

  return (
    <div className='app'>
      <h1>User Details Modal</h1>
      <button onClick={()=> setOpen(true)}>Open Form</button>
      {open&&(
        <div className='modal' onClick={click}>
          <div className='modal-content'>
            <form onSubmit={submit}>
              <h2>Fill Details</h2>
              <div className='form-group'>
                <label htmlFor="username">Username:</label>
                <input type="text"  id="username" value={formData.username} onChange={change} required/>
              </div>

              <div className='form-group'>
                <label htmlFor="email">Email Address:</label>
                <input type="text" id='email' value={formData.email} onChange={change} required/>
              </div>

              <div className='form-group'>
                <label htmlFor="phone">Phone Number:</label>
                <input type="number" id='phone' value={formData.phone} onChange={change} required/>
              </div>

              <div className='form-group'>
                <label htmlFor="dob">Date of Birth:</label>
                <input type="date" id='dob' value={formData.dob} onChange={change} required/>
              </div>

              <button type='submit' className='submit-button'>Submit</button>
            </form>
          </div>
        </div>
      )}
    
    </div>
  )
}

export default App

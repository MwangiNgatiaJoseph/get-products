import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import axios from 'axios'

const MpesaPayment = () => {

  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const[error,setError]=useState("")

  const[phone,setPhone]=useState("")


   const img_url="http://shinejoe.alwaysdata.net/static/images/"


  // recieving the parsed data from getproducts
  // destructuring {} opening smth
  // useLocation recieve data
  // || logical or

  const{product}=useLocation().state || {}

  const submit=async(e)=>{

    e.preventDefault()
    setLoading("please wait...")

    try {
      const data = new FormData();

      data.append("phone",phone)
      data.append("amount",product.product_cost)


      const response = await axios.post("http://shinejoe.alwaysdata.net/api/mpesa_payment",data)
      setLoading("");      
      setSuccess(response.message)


      
      
    } catch (error) {
            setLoading("")
      setError(error.message)
      
    }



  }




  return (
    <div className='row justify-content-center mt-4'>

      <div className='card shadow col-md-8'>
        

      <h1>Make payment-Lipa na mpesa</h1>

      <p className='text-success'>{product.product_name}</p>
      <p className='text-warning'>{product.product_cost}</p>
      <p className='text-secondary'>{product.product_description}</p>

      

        <form action="" onSubmit={submit}>


          <p  className='text-warning'>{loading}</p>
          <p  className='text-success'>{success}</p>
          <p  className='text-danger'>{error}</p>

          <input type="tel"className='form-control' placeholder='Enter Phone Starting with +254' value={phone} onChange={(e)=>setPhone(e.target.value)}/>

          <br />

          <input type="submit" className='btn btn-primary w-100 p-3'  value={"Make Payments"}/>

          <br />
          <br />

          {/* parsed data--data that has been passed */}















        </form>



      </div>
      
    </div>
      
  )
}

export default MpesaPayment
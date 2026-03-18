import React from 'react'

import { useState,useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'



const GetProducts = () => {


// initializing your hooks
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")
  const[products,setProducts]=useState([])
  const navigate=useNavigate("")

  // A variable to store our images

  const img_url="http://shinejoe.alwaysdata.net/static/images/"

  // A function to fetch products from our API

  const fetchProducts=async()=>{

    setLoading("Please wait as we retrive your products")

    try {

      // call your API
      
          const response=await axios.get("http://shinejoe.alwaysdata.net/api/getproductdetails")
      
          setProducts(response.data)
          console.log('The response is',response)
          setLoading('')

      
    } catch (error) {

      setLoading('')
      setError(error.message)
      
    }





  }
  // end of the function 'call the useEffect'

  useEffect(()=>{
    fetchProducts()
  },[])
// dependancy array avoids the reloading of a product 'avoid refetching'([])

// .map()..method from js that allows one to loop,over each product

  return (
    <div className='row'>
      <h1>Available Products</h1>
       <p className='text-warning'>{loading}</p>
        <p className='text-danger'>{error}</p>



{/* mapping through the products  */}
{products.map((product)=>(


  <div className='col-md-4 justify-content-center '>
      <div className='card shadow mt-3'>
                 
         <img src={img_url + product.product_photo } alt="" className='product_img'/>

            <div className='card-body'>

              <h3 className='text-success'>{product.product_name}</h3>
               <p className='text-dark'>{product.product_description}</p>
               <b className='text-warning'>{product.product_cost}</b>

               <br />
               <input type="buton" value='Purchase Now' className='btn bg-success w-100' onClick={()=>navigate("/mpesa",{state:{product}})}/>




             </div>

       </div>


   </div>


))}
        
</div>
  )
}

export default GetProducts
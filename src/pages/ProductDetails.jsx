import React, { useContext } from 'react'
import { ProductDataContext } from '../context/ProductContext'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {
  const data = useContext(ProductDataContext)
 const {id} =  useParams()
   let selectedproduct=''
   if(data.length>0)
    {
       selectedproduct= data.find((e)=>id==e.id )
    }
   
    console.log(selectedproduct)
   
  return (
  <div className='pro'>
        <img src={selectedproduct.image} alt="" />
        <h2>{selectedproduct.title}</h2>
        <h5>{selectedproduct.price}</h5>
      </div>
  )
}

export default ProductDetails
import React, { useContext } from 'react'
import { ProductDataContext } from '../context/ProductContext'
import { Link } from 'react-router-dom'

const Products = () => {
 const Data = useContext(ProductDataContext)
 let render = ''
 if(Data.length>0)
  {
    render = Data.map(function(e,idx)
   {
    return <Link className='product' key={idx} to={`/products/${e.id}`}>
      <div>
        <img src={e.image} alt="" />
        <h2>{e.title}</h2>
      </div>
    </Link>
   })
  }
  return (
     <div className='allproducts'>
     
   {render}
     
    </div>
  )
}

export default Products
import React, { createContext, useEffect, useState } from 'react'
import axios from 'axios'
import { getdata } from '../api/ProductApi'
export const ProductDataContext=createContext()
  const ProductContext = (props) => {
  const [productdata, setproductdata] = useState([])
  
  
let setdata = async ()=>
  {
    const data = await getdata()
    
    setproductdata(data)
  }

useEffect(function(){setdata()},[])

  return (
    <div>
      
      <ProductDataContext.Provider value={productdata}>
        {props.children}
      </ProductDataContext.Provider>

    </div>
  )
}

export default ProductContext
import React, { useContext } from 'react'
import { ShopContext } from '../context/shopContext';
import { useParams } from 'react-router-dom';
import Breadcrum from '../components/breadcrums/breadcrum';
import Display from '../components/productDisplay/display';


const Product = () => {
  const {all_product} = useContext(ShopContext);
  const {productId} = useParams();
  const product = all_product.find((e) => e.id === Number(productId))

  console.log(product)


  return (
    <div>
        <Breadcrum product={product}/>
        <Display product= {product}/>

    </div>
  )
}

export default Product


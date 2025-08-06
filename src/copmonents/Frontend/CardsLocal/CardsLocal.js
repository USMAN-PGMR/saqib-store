import React, { useState, useEffect } from 'react';
import { CartState } from '../../../context/CartContext';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { firestore } from '../../../config/firebase';
import Header from '../Header/Header';
import DarkFooter from '../DarkFooter/DarkFooter';

// let cartItems = JSON.parse(localStorage.getItem('cart')) || [];

export default function CardsLocal() {
  const {state :{cart},dispatch} = CartState();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      query(collection(firestore, 'Products'), orderBy('dateCreated', 'asc')),
      (querySnapshot) => {
        const productsData = querySnapshot.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }));
        setProducts(productsData);
        // setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // let data = state.products
  // console.log('data', products)
  console.log('cart', cart)
  return (
    <>
    <Header/>
      <div className='container  px-5'>
        <div className="row">
          <div className="col pt-5 pb-3">
            <h2 style={{fontFamily:'fantasy'}}>All Products</h2>
          </div>
        </div>
        {products.map((prod) => (
          <div className="flip-card d-inline-block mx-4 my-5" prod={prod}
            key={prod.id}
          >
            <div className="flip-card-inner">
              <div
                className="flip-card-front"
                style={{ backgroundImage: `url(${prod.image})` }}
              >
                <h4  className="price bg-white text-warning  mt-3">
                  {prod.price}$
                  </h4>
              </div>
              <div className="flip-card-back">
                <p className="title text-warning">
                  {prod.title}
                </p>
                <p className='text-warning'>{prod.category}</p>
                {
                  cart.some(p=>p.id === prod.id)?(

                <div className="btn btn-sm w-50 mx-auto btn-light mt-1 shadow text-warning" onClick={()=>{
                  dispatch({
                    type:"REMOVE_FROM_CART",
                    payload:prod,
                  })
                }} >
                  Remove
                </div>
                  ):(

                <div className="btn btn-sm w-50 mx-auto btn-warning mt-1 shadow text-white" onClick={()=>{
                  dispatch({
                    type:"ADD_TO_CART",
                    payload:prod,
                  })
                }}
                >
                  ADD
                </div>
                  )
                }
              </div>
            </div>
          </div>
          ))}  
      </div>
      <DarkFooter/>
    </>
  );
}

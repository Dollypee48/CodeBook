import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ProductCard } from "../../../Components/Elements/ProductCard";
import { getFeaturedList } from "../../../Services/productservice";
import { useCart } from "../../../Context";

export const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const { cartList, addToCart, removeFromCart } = useCart();

  useEffect(() => {
    async function fetchProducts(){
      try{
        const data = await getFeaturedList();
        setProducts(data);
      } catch(error){
        toast.error(error.message, {closeButton: true, position: "bottom-center" });
      }      
    }
    fetchProducts();
  }, [])

  return (
    <section className="my-20">
        <h1 className="text-2xl text-center font-semibold dark:text-slate-100 mb-5 underline underline-offset-8">Featured eBooks</h1>    
        <div className="flex flex-wrap justify-center lg:flex-row">

          { products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              cartList={cartList}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
            />
          )) }

        </div>
    </section>
  )
}
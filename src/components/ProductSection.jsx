import React, { useEffect, useState } from 'react'
import Button from './Button.jsx';
import ProductCard from './ProductCard.jsx';

export default function ProductSection({title,subtitle, apiUrl,bg='bg-white'}) {
    const [products,setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] =useState("");
    useEffect(()=>{
        const fetchProducts = async ()=>{
            try{
                const r = await fetch(apiUrl);
                if (!r.ok) {
                    throw new Error("Failed to fetch products")
                }
                const data = await r.json();
                const formattedProducts = data.products.slice(0,4).map((item)=>(
                    {
                    id: item.id,
                    name: item.title,
                    brand: item.brand,
                    image: item.thumbnail,
                    price: item.price,
                    oldPrice: item.price / (1 - item.discountPercentage / 100),
                    rating: item.rating
                }
                ));
                setProducts(formattedProducts);
            }
            catch(err){
                setError(err.message);
            }
            finally{
                    setLoading(false);
            }
        };
        fetchProducts();
    },[]);
  return (
    <>
    <section className={bg}>
        <div className='mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-[120px] lg:py-16'>
             <div className="flex items-start justify-between gap-3">
                <div className='space-y-2'>
                    <h2 className='text-3xl font-semibold leading-[1.12] lg:text-4xl text-[#111827]'>{title}</h2>
                    <p className="text-sm text-[#6B7280]">{subtitle}</p>
                </div>
                <Button to_page="/shop" variant="light" arrow className="w-[130px] shrink-0">View all</Button>
             </div>
             {loading &&(<p className='py-10 text-center text-gray-500'>Loading products...</p>)}
             {error && (<p className="py-10 text-center text-red-500">{error}</p>)}
             {!loading && !error &&(
                <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {
                        products.map((product)=>(
                            <ProductCard key={product.id} product={product}/>
                        ))
                    }
                </div>
             )}
        </div>
    </section>
    </>
  )
}

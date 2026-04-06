import React from 'react'
import ProductCard from './ProductCard'

const CategoryRow = ({ title, products, viewAllLink = "#" }) => {
  // Only show first 6 products for row view
  const displayProducts = products.slice(0, 6)
  
  return (
    <div className="my-6">
      {/* Category Header */}
      <div className="flex justify-between items-center mb-4 px-4">
        <h2 className="text-xl font-bold text-gray-800">{title}</h2>
        <a href="https://www.amazon.in/b/?_encoding=UTF8&node=28253258031&ref=ls_gwc_mb_en8_&pd_rd_w=EnHkN&content-id=amzn1.sym.8ed192d2-6c3c-424a-90d2-aa4e74a6cef0&pf_rd_p=8ed192d2-6c3c-424a-90d2-aa4e74a6cef0&pf_rd_r=4H8QEF9QWVZ15N0C3WXY&pd_rd_wg=uzIrQ&pd_rd_r=df6275cf-8395-4c44-a7f9-f2ee4e3145ae&ref_=pd_hp_d_btf_ls_gwc_pc_en2_"
         className="text-blue-600 hover:text-blue-800 text-sm">
          See more offers →
        </a>
      </div>
      
      {/* Products Row - Horizontal Scroll on mobile, Grid on desktop */}
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-4 px-4 min-w-max md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 md:min-w-0">
          {displayProducts.map(product => (
            <div key={product.id} className="w-[250px] md:w-auto">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CategoryRow
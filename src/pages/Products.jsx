import React from "react";
import styles from "../styles/Product.module.css";
import CategorySlider from "../layouts/CategorySlider";
import ProductSlider from "../layouts/ProductSlider";
import newLaunches from "../json/newLaunches.json";
import ailDeals from "../json/DailDeals.json";
import bestSellerCategoriesVideos from "../json/bestSellerCategories.json";

import DailDealsCount from "../layouts/DailDealsCount";
import Benefits from "../layouts/Benefits"


const Products = () => {
  return (
    <div className={styles.container} id="products">
      <ProductSlider
        data={bestSellerCategoriesVideos}
        type={"video-slider"}
        tittle={"Explore"}
        highlight={"Best Sellers"}
      />

      <section>
        <h2>
          Shop by <span className={styles.under_line}>Categories</span>
        </h2>
        <CategorySlider />
      </section>

      <DailDealsCount
      tittle={"Daily"}
      highlight={"Deals"}/>
   

     

      <ProductSlider
        data={ailDeals}
        type={"product-slider"}
        tittle={"Daily"}
        highlight={"Deals"}

      />
      <ProductSlider
        data={newLaunches}
        type={"product-slider"}
        tittle={"New"}
        highlight={"Launches"}

        


      />
     

     <Benefits/>
     
 

    </div>
  );
};

export default Products;

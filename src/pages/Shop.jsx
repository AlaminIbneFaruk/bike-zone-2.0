import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import Bike from "../components/Bike";
import SectionTitle from "../components/SectionTitle";

const Shop = () => {
  const FeaturedBikes = useLoaderData();
  const [featuredBikes, setFeaturedBikes] = useState([]);
  useEffect(() => {
    setFeaturedBikes(FeaturedBikes);
  }, [FeaturedBikes]);
  return (
    <div className="py-12">
      <div>
        <SectionTitle
          title={"All the Bikes"}
          subtitle={"All the related bike news in one place"}
        />
      </div>
      <div className="flex items-center justify-center container mx-auto ">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredBikes.map((bike) => (
            <Bike bike={bike} key={bike.id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;

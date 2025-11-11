import React, { useEffect, useState } from 'react';
import SectionTitle from './SectionTitle';
import Bike from './Bike';
import { useLoaderData } from 'react-router';


const Featured = () => {
    const FeaturedBikes=useLoaderData();
    const [featuredBikes,setFeaturedBikes]=useState([]);
    useEffect(()=>{
        setFeaturedBikes(FeaturedBikes)
    },[FeaturedBikes])

    return (
        <div className='container mx-auto p-6'>
            <SectionTitle title="Featured Products" subtitle="Check out our featured products below." />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8 justify-items-center">
                {featuredBikes?.map((bike) => (
                    <Bike bike={bike} key={bike.id}/>
                ))}
            </div>
        </div>
    );
};

export default Featured;
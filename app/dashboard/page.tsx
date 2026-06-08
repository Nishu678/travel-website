import React from "react";
import HeroSection from "../components/HeroSection";
import FeaturedTrips from "../components/FeaturedTrips";
import TrendingDestinations from "../components/TrendingDestinations";
import StayReserved from "../components/StayReserved";
import Payment from "../components/Payment";
import Subscribe from "../components/Subscribe";

const page = () => {
  return (
    <div>
      <HeroSection />
      <FeaturedTrips />
      <TrendingDestinations />
      <StayReserved />
      <Payment />
      <Subscribe />
    </div>
  );
};

export default page;

import React, { useEffect, useState } from "react";
import NavBar from "../../Components/NavBar/NavBar";
import Slider from "../../Components/Slider/Slider";
import Tips from "../../Components/Tips/Tips";
import Experts from "../../Components/Experts/Experts";
import BestChoices from "../../Components/BestChoices/BestChoices";
import Loader from "../../Components/Loader/Loader";
import WhyChooseUs from "../../Components/WhyChooseUs/WhyChooseUs";

const Home = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    setLoading(true);
    const loadData = fetch("/serviceinfo.json")
      .then((res) => res.json())
      .then((dt) => setData(dt))
      .catch((error) => alert(error))
      .finally(() => setLoading(false));
  }, []);
  return (
    <div>
      <Slider></Slider>
      <div className="my-20">
        <Tips></Tips>
      </div>
      <div className="my-20">
        <Experts></Experts>
      </div>
      <div className="my-20">
        {loading ? <Loader /> : <BestChoices data={data} />}
      </div>
      <div className="my-20">
        <WhyChooseUs></WhyChooseUs>
      </div>
    </div>
  );
};

export default Home;

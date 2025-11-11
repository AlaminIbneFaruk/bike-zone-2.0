import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import News from "../components/News";
import SectionTitle from "../components/SectionTitle";

const Newses = () => {
  const Newses = useLoaderData();
  const [newses, setNewses] = useState([]);
  useEffect(() => {
    setNewses(Newses);
  }, [Newses]);
  return (
    <div className="py-12">
        <div>
            <SectionTitle title={"Latest News"} subtitle={"All the related bike news in one place"}/>
        </div>
      <div className="grid grid-cols-1 md:grid-cols-2 ">
        {newses.map((news) => (
          <News news={news} key={news?.id} />
        ))}
      </div>
      ;
    </div>
  );
};

export default Newses;

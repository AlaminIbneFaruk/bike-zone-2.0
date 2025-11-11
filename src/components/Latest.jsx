import  { useEffect, useState } from "react";
import SectionTitle from "./SectionTitle";
import News from "./News";

const Latest = () => {

  const [newses, setNewses] = useState([]);
  useEffect(() => {
    const fetchNews=()=>{
        fetch('news.json').then(res=>res.json()).then(data=>setNewses(data))
    }
    fetchNews()
  }, []);
  return (
    <div className="h-full p-10">
      <SectionTitle title="Latest News" subtitle="Check out our latest news" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {newses.map((news, ) => (
          <News news={news} key={news.id}/>
        ))}
      </div>
    </div>
  );
};

export default Latest;

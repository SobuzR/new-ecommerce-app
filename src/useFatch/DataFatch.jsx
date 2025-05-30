import React, { useEffect, useState } from "react";

const DataFatch = (url) => {
  const [data, setData] = useState("");
  const [loding, setLoding] = useState(false);
  const [error, setError] = useState(null);

  const AllDataFatch = async (url) => {
    setLoding(true);
    try {
      const res = await fetch(url);
      const item = await res.json();
      setData(item);
      setLoding(false);
    } catch (error) {
      setError(error);
      setLoding(false);
    }
  };

  useEffect(() => {
    AllDataFatch(url);
  }, [url]);

  return { data, error, loding, setData };
};

export default DataFatch;

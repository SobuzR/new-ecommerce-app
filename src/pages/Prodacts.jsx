import React, { useEffect, useState } from "react";
import DataFatch from "../useFatch/DataFatch";
import Prodact from "../Components/Prodact";
import Shop_1 from "../assets/img/Shop(4).png";
import Shop_2 from "../assets/img/Shop(5).png";
import Shop_3 from "../assets/img/Shop(6).png";
import Shop_4 from "../assets/img/Shop(7).png";
import { FcNext, FcPrevious } from "react-icons/fc";
import Sort from "../Components/Sort";
const Prodacts = ({ searchTerm }) => {
  const prodaceLimist = 30;
  const [carenPages, setCarenPages] = useState(1);
  // console.log(carenPages);
  const [url, setUrl] = useState(
    `https://dummyjson.com/products?limit=${prodaceLimist}&skip=0`
  );
  const [sortCriteria, setSortCriteria] = useState(""); // Moved this up

  useEffect(() => {
    let newUrl = `https://dummyjson.com/products?limit=${prodaceLimist}&skip=${
      (carenPages - 1) * prodaceLimist
    }`;
    if (sortCriteria) {
      const [sortBy, order] = sortCriteria.split("-");
      newUrl += `&sortBy=${sortBy}&order=${order}`;
    }

    setUrl(newUrl);
  }, [carenPages, sortCriteria]);

  const [totalPages, setTotalPages] = useState(0);
  const { data, error, loding } = DataFatch(url);
  const [filteredData, setFilteredData] = useState([]);
  // console.log(sortCriteria);

  const { products } = data;

  useEffect(() => {
    if (data?.total != null) {
      setTotalPages(Math.ceil(data.total / prodaceLimist));
    }
  }, [data?.total]);

  useEffect(() => {
    if (products && products.length > 0) {
      if (searchTerm) {
        const filtered = products.filter((product) =>
          product.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredData(filtered);
      } else {
        setFilteredData(products);
      }
    }
  }, [searchTerm, products]);
  console.log(searchTerm);

  // console.log(totalPages);

  const handelButtenClick = (namber) => {
    setCarenPages(namber);
  };

  const handelPrevesChieng = () => {
    if (carenPages > 1) {
      setCarenPages(carenPages - 1);
    }
  };
  const handelNexPages = () => {
    if (carenPages < totalPages) {
      setCarenPages(carenPages + 1);
    }
  };

  const vagebailPagesNamber = () => {
    const visiblePages = 3;
    const pages = [];
    let startPages = Math.max(1, carenPages - Math.floor(visiblePages / 2));
    let endPages = Math.min(totalPages, startPages + visiblePages - 1);

    if (endPages - startPages < visiblePages - 1) {
      startPages = Math.max(1, endPages - visiblePages + 1);
    }
    for (let i = startPages; i <= endPages; i++) {
      pages.push(i);
    }

    return pages;
  };

  const visileNamberPages = vagebailPagesNamber();

  const handelShortChange = (event) => {
    setSortCriteria(event.target.value);
  };

  return (
    <header className='body'>
      <div className='Bananar_cad'>
        <div className='Bananar'>
          <div className='Banar_card'>
            <div className='banar_offr_title'>
              <h4>for online order</h4>
              <h1>30% off</h1>
            </div>
            <div className='banar_title'>
              <img src={Shop_1} alt='Banar' className='img_1 img' />
              <img src={Shop_2} alt='Banar' className='img_2 img' />
              <img src={Shop_4} alt='Banar' className='img_3 img ' />
              <img src={Shop_3} alt='Banar' className='img_4 img' />
            </div>
          </div>
        </div>
      </div>
      <div className='prodact_cad'>
        <div className='title'>
          <div className='prodact_tiile'>
            {" "}
            <h1>ALL PRODACTS</h1>
            <div className='aria'>
              <Sort
                handelShortChange={handelShortChange}
                sortCriteria={sortCriteria}
              />
            </div>
          </div>

          <div>
            {loding && <h3>LODING....</h3>}
            {error && <h6>{error.message}</h6>}
          </div>
        </div>
        <div className='prodact_body'>
          {filteredData.length > 0 ? (
            filteredData.map((items) => (
              <Prodact key={items.id} prodact={items} />
            ))
          ) : (
            <h6 className='prodact_not_found'>Prodact is not fount</h6>
          )}
        </div>
        <div className='item_psrPages'>
          <button onClick={handelPrevesChieng} disabled={carenPages === 1}>
            <FcPrevious />
          </button>

          {visileNamberPages.map((namber) => {
            return (
              <button
                key={namber}
                onClick={() => handelButtenClick(namber)}
                className={carenPages === namber ? "activ" : ""}
              >
                {namber}
              </button>
            );
          })}
          <button onClick={handelNexPages} disabled={carenPages === totalPages}>
            <FcNext />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Prodacts;

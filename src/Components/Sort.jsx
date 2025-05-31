import React from "react";

const Sort = ({ sortCriteria, handelShortChange }) => {
  return (
    <>
      {" "}
      <select
        name=''
        id=''
        value={sortCriteria}
        onChange={handelShortChange}
        className='select'
      >
        <option value=''>Sort By</option>
        <option value='price-asc'>Proce: Low to High </option>
        <option value='price-desc'>Price: High to Low</option>
        <option value='rating-asc'>Rating: Low to High</option>
        <option value='rating-desc'>Rating: High to Low</option>
      </select>
    </>
  );
};

export default Sort;

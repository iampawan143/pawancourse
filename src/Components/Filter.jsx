import React from 'react'

const Filter = (props) => {
  let filterData = props.filterData;
  let category=props.category;
  let setCategory=props.setCategory;

  function clickhandler(title){
    setCategory(title)
  }

  return (
    <div className='filter-container' >
      {
        filterData.map((data) => (
          <button key={data.id} className='filter-button' data-selected={category === data.title}  onClick={() => clickhandler(data.title)}>{data.title}</button>
        ))
      }
    </div>
  )
}

export default Filter

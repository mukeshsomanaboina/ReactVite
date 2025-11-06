import React from 'react'

const DetailsData = (props) => {
    let {employeesData} = props;
    console.log(employeesData);
  return (
    <div>
        {employeesData?.map((value) => {
            return(
                <>
                <h1>Name is {value.employeeName}</h1>
                <p>Is available: {value.isAvailable? "online":"busy"}</p>
                </>
            )

        })}
    </div>
  )
}

export default DetailsData
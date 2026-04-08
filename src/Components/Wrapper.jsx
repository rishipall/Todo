// import React, { createContext } from 'react'
// // creating the context 
// // contect data or universal data ko hold krta hai 
// export const todocontext = createContext(null);
//  // starting value will be null


// const Wrapper = (props) => {
//     let myname = "My Name is Rishi pal";
   
//   return (
//     <div>
//       <todocontext.Provider value = {"Hello From HOC context"}>
//         {props.children} 
//        </todocontext.Provider>
//       {/* after creating the context aapko wrap krna padega  */}
//   {/* // if you pass <App/> in Opening and closing but if you pass app as a props you can simple use props.app  */}

//     </div>
//   )
// }

// export default Wrapper


import React, { createContext, useState } from 'react'
export const todocontext = createContext(null)

const Wrapper = (props) => {
   const [todos, settodos] = useState([])
 
  return (
    <div>
      <todocontext.Provider value={[todos,settodos]}>
      {props.children}
      </todocontext.Provider>

    </div>
  )
}

export default Wrapper
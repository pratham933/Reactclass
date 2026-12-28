import "./App.css";

import { Student, Teacher } from "./Student";

function App(){

  // let name = "Priya";
  // let age = 23;

  // let a = 10;
  // let b = 20;

  return(
      <>
      <Navbar/>


      <Student />

      <Teacher />
          
      <p>Hye everyone</p>
       {/* <h1>Name:{name}</h1> */}
       {/* <p>Age:{age}</p> */}
       {/* <h1>Sum :- {a + b }</h1> */}

       {/* <h1 style={{ color : "blue"}}>Hello students</h1> */}
      </>
 
  )
}

export default App;



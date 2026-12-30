// import "./App.css";

// import { Student, Teacher } from "./pages/Student";

// function App(){

//   // let name = "Priya";  
//   // let age = 23;

//   // let a = 10;
//   // let b = 20;

//   return(
//       <>

//       <Student />

//       <Teacher />
          
//       <p>Hye everyone</p>
//        {/* <h1>Name:{name}</h1> */}
//        {/* <p>Age:{age}</p> */}
//        {/* <h1>Sum :- {a + b }</h1> */}

//        {/* <h1 style={{ color : "blue"}}>Hello students</h1> */}
//       </>
 
//   )
// }

// export default App;

// function Student(props){
//   return(
//     <>
//       <h1>Student</h1>
//       <p>Name: {props.name}</p>
//       <p>Course: {props.course}</p>
//     </>
//   )
// }

// function App(){
//   return(
//     <>
//       <Student name = "Khushi" course = "MERN" />
//       <Student name = "Priyanshu" course = "MERN STACK" />
//       <Student name = "Priya" course = "MERN" />
//       <Student name = "Vaibhav" course = "MERN" />
//     </>
//   )
// }

// export default App;


// function Student({ name , age , course }){
//   return(
//       <>
//         <h1>{name}</h1>
//         <h3> Age :- {age}</h3>
//         <h2>Course :-{course}</h2>
//       </>
//   )
// }

// function App(){
//   return(
//     <>
//       <Student 
//         name = "Priyanshu"
//         age = {20}
//         course= "MERN"
//       />
//       <Student 
//         name = "Vaibhav"
//         age = {22}
//         course= "Python"
//       />
//       <Student 
//         name = "Priya"
//         age = {21}
//         course= "MERN"
//       />
//     </>
//   )
// }

// export default App;


// function Student(props){
//     const { name , age } = props;

//     return(
//       <>
//          <h1>{name}</h1>
//          <h3> Age :- {age}</h3>
//       </>
//     )
// }

// function App(){
//   return(
//     <>
//       <Student
//         name = "Khushi"
//         age = {20}
//       />
//     </>
//   )
// }

// export default App;

// function Student({ 
//     name ,
//      course = "MERN" ,
//    city = "Full stack" }){
//   return(
//     <>
//       <h1>{name}</h1>
//       <p>{course}</p>
//       <p>{city}</p>
//     </>
//   )
// }

// function App(){
//   return(
//     <>
//       <Student 
//         name = "Priya"
//       />
//       <Student 
//         name = "Vaibhav"
//       />
//       <Student 
//         name = "Khushi"
//       />
//       <Student 
//         name = "Priyanshu"
//       />
//     </>
//   )
// }

// export default App;

// function Student(props){
//   return(
//     <>
//         <h1>Student Name :- {props.name}</h1>
//     </>
//   )
// }

// function Profile(props){
//   return(
//     <>
//       <Student 
//         name = {props.name}
//       />
//     </>
//   )
// }

// function Navbar(props){
//   return(
//     <>
//       <Profile 
//         name = {props.name}
//       />
//     </>
//   )
// }

// function App(){
//   let name = "Priyanshu";

//   return(
//     <>
//       <Navbar name={name}
//      />
//      </>
//   )
// }

// export default App;

// student card :- Name , age , course 

// Product card :- Name , price , sell

import Button  from "./components/Button/Button";
import Card from "./components/Card/Card";

function App(){
    return(
        <>
            <h1 className="text-primary">Hello All</h1>

            <Button 
                text = "Login"
                type = "priyanshu"
            />
            <Button 
                text = "Register"
                type = "success"
            />
            <Button 
                text = "Register"   
            />
            <Button 
                text = "Delete"
                type = "danger"
            />

            <Card 
                title= "JavaScipt"
                descripation="Master JS Concepts."
                price= "899/-"
            />
            <Card 
                title= "Typescipt"
                descripation="Master typescript Concepts."
                price= "599/-"
            />
            <Card 
                title= "Java"
                descripation="Master Java Concepts."
                price= "699/-"
            />
        </>
    )
}

export default App;
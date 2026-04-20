import React, { useState } from 'react'
import Input from '../component/input'



const TodoHome = () => {

const [input , setInput] = useState("")    // string 
// const[data , setData] = useState([])
// console.log("data value"+data)
const [data, setData] = useState(() => {
 
    const savedTodos = localStorage.getItem("todos");
    // If we find saved todos, we parse the string back into an array.
    // If local storage is empty, we default to an empty array [].
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  console.log("user",data)

const [isEditing, setIsEditing] = useState(false);
  const [currentTodoIndex, setCurrentTodoIndex] = useState(null);
  console.log(currentTodoIndex)
console.log(" data value  = " + input)

console.log("data",data)


// const saved =() =>{

//     let saveddata = [ ...data , input]
//     setData( saveddata)
//     localStorage.setItem("todos" , JSON.stringify(saveddata))
//     setInput("");
// }



const saved = () => {
    if (input.trim() === "") return; // Don't add blank items

    let updatedData;

    if (isEditing) {
      // --- EDIT MODE ---
      // Map through and update only the item at the specific index
      updatedData = data.map((item, index) =>
        index === currentTodoIndex ? input : item     //upadate input value if index match otherwise give given item
      );
      
      // Reset edit states
      setIsEditing(false);
      setCurrentTodoIndex(null);
    } else {
      // --- ADD MODE ---
      updatedData = [...data, input];
    }

    // Save to state and update LocalStorage
    setData(updatedData);
    localStorage.setItem("todos", JSON.stringify(updatedData));
    setInput(""); // Clear input field
  };

  // Function to start editing
  const startEdit = (todoText, index) => {
    setIsEditing(true);
    setCurrentTodoIndex(index); // Remember which index we are editing
    setInput(todoText);         // Put the text back in the input box
  };



  
const deleteTodo = (indexToDelete) => {
    const updatedData = data.filter((_, index) => index !== indexToDelete);
    setData(updatedData);
    localStorage.setItem("todos", JSON.stringify(updatedData));


    if (currentTodoIndex === indexToDelete) {
      setIsEditing(false);
      setCurrentTodoIndex(null);
      setInput("");
    }
  };

  return (
   <>
   
  
 <Input data = {input}   setInputdata={setInput} />
   <button  onClick={saved}>{isEditing ? "Update" : "Add"}</button>


   <ul>
        {data.map((todo,index) => (
          <li key={index}>{todo}<button onClick={() => deleteTodo(index) }>key</button><button onClick={() => startEdit(todo)}>Edit</button></li>
        ))}
      </ul>
   
   
   </>
  )
}

export default TodoHome
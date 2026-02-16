import { createContext, useContext } from 'react'

//  შექმენი Context და Provider, Provider-იდან გადაეცი ტექსტი "Hello Context" და child
//  კომპონენტში useContext-ით გამოიტანე ეს ტექსტი.

function App() {
  const text = createContext();


  const provider = ({ children }) => {
    const value = "Hello COntext"
  }

  return{
    <MyContext.Provider value ={value}>
      {children}
      </text.Provider>
  }










}

export default App

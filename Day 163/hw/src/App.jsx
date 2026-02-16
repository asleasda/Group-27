import React, { createContext, useContext } from "react";

const ThemeContext = createContext();
const UserContext = createContext();
const LanguageContext = createContext();
const AuthContext = createContext();
const CounterContext = createContext();

function Header() {
  const theme = useContext(ThemeContext);
  return <h2>მიმდინარე თემა არის: {theme}</h2>;
}

function Button() {
  const theme = useContext(ThemeContext);
  return <button>მიმდინარე თემა არის: {theme}</button>;
}

function Greeting() {
  const user = useContext(UserContext);
  return <p>გამარჯობა, {user}</p>;
}

function LanguageMessage() {
  const lang = useContext(LanguageContext);
  return <p>{lang === "ka" ? "გამარჯობა" : "Hello"}</p>;
}

function AuthStatus() {
  const isLoggedIn = useContext(AuthContext);
  return <p>{isLoggedIn ? "მომხმარებელი შესულია" : "გთხოვ დალოგინდე"}</p>;
}

function CounterDisplay() {
  const count = useContext(CounterContext);
  return <p>Current count: {count}</p>;
}

function App() {
  return (
    <ThemeContext.Provider value="light">
      <UserContext.Provider value="Jemaliko">
        <LanguageContext.Provider value="ka">
          <AuthContext.Provider value={true}>
            <CounterContext.Provider value={0}>
              <Header />
              <Button />
              <Greeting />
              <LanguageMessage />
              <AuthStatus />
              <CounterDisplay />
            </CounterContext.Provider>
          </AuthContext.Provider>
        </LanguageContext.Provider>
      </UserContext.Provider>
    </ThemeContext.Provider>
  );
}

export default App;

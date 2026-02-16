// 1) რეაქთში useState არის ერთერთი ჰუკი, რომელიც გვაძლევს შესაძლებლობას რენდერის დროს შევინარჩუნოთ კომპონენტის
// მდგომარეობა (state იგივე)
// 2) რენდერისას ჩვეულებრივი ცვლადი კომპონენტებს არ იცავს.

// 3
// let root = ReactDOM.createRoot(document.getElementById('root'))

// function A() {
//   const [text, TText] = useState("Hello");

//   const Clicking = () => {
//     TText("World");
//   };
//   return (
//     <div>
      
//       <button onClick={Clicking}>txt</button>
//     </div>
//   );
// }


// 4)

// let root = ReactDOM.createRoot(document.getElementById('root'))

// function Count() {
//   const [count, countt] = useState(0);

//   const plus = () => {
//     countt(count + 1);
//   };
//   return (
//     <div>
//       <button onClick={plus}>+++</button>
//     </div>
//   );
// }



// 5) <button onClick={minus}>Decrease</button>
//  const minus = () => {
//     countt(count - 1);
//   };


// 6)  <button onClick={reset}>Reset</button>
//   const reset = () => {
//     countt( count * 0);
//   };
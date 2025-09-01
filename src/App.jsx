// import './App.css'

// function App() {

//   return (
//     <></>
//   )
// }

// export default App


// In your App.js or a specific page component

import StarryBackground from './components/StarryBackground';
import './App.css'; // Make sure you have some basic styling

function App() {
  return (
    <div className="App">
      <StarryBackground />
      <header className="App-header">
        <h1>My Starry background</h1>
        <p>tag line goes here</p>
      </header>
    </div>
  );
}

export default App;
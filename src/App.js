
import './App.css';
import Navbar from './components/Navbar';
import Textform from './components/TextForm';

function App() {
  return (<>
    <Navbar title = "TEXTUTILS" />
    <div className="container" >
    <Textform texta = "Enter Your Text to analyze" />
    </div>
    </>
  );
}

export default App;

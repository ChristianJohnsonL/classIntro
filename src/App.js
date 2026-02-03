import './App.css';
import FontLink from './FontLink';
import { TypeAnimation } from 'react-type-animation';



function App() {
  return (
    <div className="app">
      <div className = "box">
        <TypeAnimation
          sequence={[
            'Hello World',
            1000,
            "What's good?",
            1000
          ]}
          wrapper="span"
          speed={50}
          className="font-link"
          style={{ fontSize: '4rem', display: 'inline-block' }}
        />
        <p className = "intro">My name is Christian Johnson, I am a Senior, Software Engineering Major from Atlanta, GA. I am interested in embedded systems, backend development, and UI/UX</p>
      </div>
    </div>
  );
}

export default App;

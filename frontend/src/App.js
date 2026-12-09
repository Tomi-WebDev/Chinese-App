/* import './App.css'; */
import './AppTheme.css';
import First100Words from './pages/Italian/First100Words';
import IrregularVerbsGerman from './pages/German/IrregularVerbsPast.jsx';
import Footer from './components/UI/Footer/Footer.jsx';
import SignUp from './components/SignUp/SignUp.jsx';
import Login from './components/Login/Login.jsx';
// import RussianDay3 from './pages/Russian/RussianDay3.jsx';
// import RussianDay4 from './pages/Russian/RussianDay4.jsx';
import EverydayPhrases from './pages/French/EverydayPhrases.jsx';
import Welkom from './pages/Welkom.jsx';
import Home from './pages/Home.jsx';
import Lesson1 from './pages/Lessons/Lesson1.jsx';
import Lesson2 from './pages/Lessons/Lesson2.jsx';
import Lesson3 from './pages/Lessons/Lesson3.jsx';
import Lesson4 from './pages/Lessons/Lesson4.jsx';
import Lesson5 from './pages/Lessons/Lesson5.jsx';
import Lesson6 from './pages/Lessons/Lesson6.jsx';
import Lesson7 from './pages/Lessons/Lesson7.jsx';
import Lesson8 from './pages/Lessons/Lesson8.jsx';
import Lesson9 from './pages/Lessons/Lesson9.jsx';
import Lesson10 from './pages/Lessons/Lesson10.jsx';
import Lesson11 from './pages/Lessons/Lesson11.jsx';
import Lesson12 from './pages/Lessons/Lesson12.jsx';
import Lesson13 from './pages/Lessons/Lesson13.jsx';
import Lesson14 from './pages/Lessons/Lesson14.jsx';
import Lesson15 from './pages/Lessons/Lesson15.jsx';
import Lesson16 from './pages/Lessons/Lesson16.jsx';
import Lesson17 from './pages/Lessons/Lesson17.jsx';
import Lesson18 from './pages/Lessons/Lesson18.jsx';
import Lesson19 from './pages/Lessons/Lesson19.jsx';
import Lesson20 from './pages/Lessons/Lesson20.jsx';
import Lesson21 from './pages/Lessons/Lesson21.jsx';
import Lesson22 from './pages/Lessons/Lesson22.jsx';
import Lesson23 from './pages/Lessons/Lesson23.jsx';
import Lesson24 from './pages/Lessons/Lesson24.jsx';
import Lesson25 from './pages/Lessons/Lesson25.jsx';
import LatestLesson from './pages/Lessons/LatestLesson.jsx';
import Test1 from './pages/Lessons/Test1.jsx';
import Sentences1 from './pages/Lessons/Sentences1.jsx';
import Extra1 from './pages/Lessons/Extra1.jsx';
import ElonLesson1 from './pages/Lessons/ElonLesson1.jsx';
import HanyuJiaochengLesson1 from './pages/Lessons/HanyuJiaochengLesson1.jsx';
import HSK1Lesson1 from './pages/Lessons/HSK1Lesson1.jsx';

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Login from './Login';
// import Signup from './Signup';

import React, {useEffect, useState} from "react";
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);

  return null;
}

function KeepKeyboardOverContent() {
  useEffect(() => {
    const virtualKeyboard = navigator.virtualKeyboard;
    if (!virtualKeyboard) return undefined;

    const previousOverlaySetting = virtualKeyboard.overlaysContent;
    virtualKeyboard.overlaysContent = true;

    return () => {
      virtualKeyboard.overlaysContent = previousOverlaySetting;
    };
  }, []);

  return null;
}

function App() {

  // const [selectedComponent, setSelectedComponent] = useState(null);

  // const selectTheme = (componentName) => {
  //   setSelectedComponent(componentName);
  // };

  // const renderSelectedComponent = () => {
  //   switch (selectedComponent) {
  //     case 'First 100 Italian Words':
  //       return <First100Words />
  //     case 'Welkom':
  //       return <Welkom />;
  //     // case 'Körperteile':
  //     //   return <Körperteile />;
  //     // case 'Monate':
  //     //   return <Monate />;
  //     // case 'Week':
  //     //   return <Week />;
  //     // case 'Seasons':
  //     //   return <Seasons firstLanguage={firstLanguage} secondLanguage={secondLanguage}/>;
  //     // case 'FoodsOne':
  //     //   return <FoodsOne />;
  //     // case 'RussianDay1':
  //     //   return <RussianDay1 />
  //     default:
  //       return null;
  //   }
  // };

// export default Navbar;


  return (
    <div className="App">
      <Router>
        <ScrollToTop />
        <KeepKeyboardOverContent />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          {/* <Route path="/russian" element={<RussianDay3 />} /> */}
          {/* <Route path="/russian4" element={<RussianDay4 />} /> */}
          <Route path='/' element={<Home />}/>
          <Route path='/italian' element={<First100Words />}/>
          <Route path='/lesson-1' element={<Lesson1 />}/>
          <Route path='/lesson-2' element={<Lesson2 />}/>
          <Route path='/lesson-3' element={<Lesson3 />}/>
          <Route path='/lesson-4' element={<Lesson4 />}/>
          <Route path='/lesson-5' element={<Lesson5 />}/>
          <Route path='/lesson-6' element={<Lesson6 />}/>
          <Route path='/lesson-7' element={<Lesson7 />}/>
          <Route path='/lesson-8' element={<Lesson8 />}/>
          <Route path='/lesson-9' element={<Lesson9 />}/>
          <Route path='/lesson-10' element={<Lesson10 />}/>
          <Route path='/lesson-11' element={<Lesson11 />}/>
          <Route path='/lesson-12' element={<Lesson12 />}/>
          <Route path='/lesson-13' element={<Lesson13 />}/>
          <Route path='/lesson-14' element={<Lesson14 />}/>
          <Route path='/lesson-15' element={<Lesson15 />}/>
          <Route path='/lesson-16' element={<Lesson16 />}/>
          <Route path='/lesson-17' element={<Lesson17 />}/>
          <Route path='/lesson-18' element={<Lesson18 />}/>
          <Route path='/lesson-19' element={<Lesson19 />}/>
          <Route path='/lesson-20' element={<Lesson20 />}/>
          <Route path='/lesson-21' element={<Lesson21 />}/>
          <Route path='/lesson-22' element={<Lesson22 />}/>
          <Route path='/lesson-23' element={<Lesson23 />}/>
          <Route path='/lesson-24' element={<Lesson24 />}/>
          <Route path='/lesson-25' element={<Lesson25 />}/>
          <Route path='/latest-lesson' element={<LatestLesson />}/>
          <Route path='/test-1' element={<Test1 />}/>
          <Route path='/sentences-1' element={<Sentences1 />}/>
          <Route path='/extra-1' element={<Extra1 />}/>
          <Route path='/elon-lesson-1' element={<ElonLesson1 />}/>
          <Route path='/hanyu-jiaocheng-lesson-1' element={<HanyuJiaochengLesson1 />}/>
          <Route path='/hsk1-lesson-1' element={<HSK1Lesson1 />}/>
          {/* <Route path='/' element={<EverydayPhrases />}/> */}
          {/* <Route path='/' element={<IrregularVerbsGerman />}/> */}
          {/* <Route path='/hoofdstuk_1' element={<Welkom />}/> */}
        </Routes>
      </Router>
    </div>
  );
}

export default App;

{/* <Navbar />
      <First100Words /> */}
      {/* <Navbar /> */}
      {/* <div className="navbar">
            <div className="title">
                <h1>Vocab Coach</h1>
            </div>
            <div className="native_language">
                <img src={germanFlag} alt="" onClick={(event) => handleFirstLanguageChange('de', event)}/>
                <img src={frenchFlag} alt="" onClick={(event) => handleFirstLanguageChange('fr', event)}/>
                <img src={britishFlag} alt="" onClick={(event) => handleFirstLanguageChange('en', event)}/>
            </div>
            <div className="native_language">
                <img src={germanFlag} alt="" onClick={(event) => handleSecondLanguageChange('de', event)}/>
                <img src={frenchFlag} alt="" onClick={(event) => handleSecondLanguageChange('fr', event)}/>
                <img src={britishFlag} alt="" onClick={(event) => handleSecondLanguageChange('en', event)}/>
            </div>
        </div> */}
      {/* <div className='themes'> */}
        {/* <button onClick={() => selectTheme('First 100 Italian Words')}>First 100 Italian Words</button> */}
        {/* <button onClick={() => selectTheme('AngabenZurPerson')}>Personal Information</button>
        <button onClick={() => selectTheme('Körperteile')}>Body Parts</button>
        <button onClick={() => selectTheme('Monate')}>Months</button>
        <button onClick={() => selectTheme('Week')}>Days of the Week</button>
        <button onClick={() => selectTheme('Seasons')}>Seasons</button>
        <button onClick={() => selectTheme('FoodsOne')}>Foods One</button>
        <button onClick={() => selectTheme('RussianDay1')}>Russian First Day</button> */}
      {/* </div> */}
      {/* <VerbPracticeEtre /> */}
      {/* {renderSelectedComponent()} */}




  // const Navbar = () => {

    // const [firstLanguage, setFirstLanguage] = useState('de');
    // const [secondLanguage, setSecondLanguage] = useState('fr');

    // const handleFirstLanguageChange = (language, event) => {

    //   const firstLanguageButtons = document.querySelectorAll('.native_language img');
    //   firstLanguageButtons.forEach(button => {
    //     button.classList.remove('selected');
    //   });

    //   // Add the 'selected' class to the clicked button
    //   event.target.classList.add('selected');

    //   setFirstLanguage(language);
    // }

    // const handleSecondLanguageChange = (language, event) => {

    //   const secondLanguageButtons = document.querySelectorAll('.native_language:last-child img');
    //   secondLanguageButtons.forEach(button => {
    //     button.classList.remove('selected');
    //   });

    //   // Add the 'selected' class to the clicked button
    //   event.target.classList.add('selected');

    //   setSecondLanguage(language);
    // }

    // return (
        
    // )
  // }
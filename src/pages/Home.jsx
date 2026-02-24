import React, { useContext, useRef } from 'react';
import '../index.css';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { TitleContext } from '../context/TitleContext';

const Main = () => {
  const { setName } = useContext(TitleContext);
  const inputRef = useRef();

  const handleClick = () => {
    const val = inputRef.current.value;
    setName(val);
  };

  return (
    <main>
      <div className="top-box">
       <br />

        <section className='section'>
          <br />

          <h2 className="subheaders">Remember to live out our values</h2>
          <ul>
            <li>Relentless Learning and Growth</li>
            <li>Creative Problem Solving</li>
            <li>Curiosity Driven Exploration</li>
          </ul>
        </section>
      </div>
          <br />

      <section className='section'>
        <h2 className="subheaders">Upcoming Events</h2>
        <ul>
          <li><b>Feb 7: </b> Employee Hack-a-ston</li>
          <li><b>Mar 7: </b> Food Bank Volunteering</li>
          <li><b>Apr 4: </b> Company Retreat</li>
        </ul>
      </section>
      
          <br />

      <section className='section'>
        <h2 className="subheaders">Latest event</h2>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Omnis animi laudantium eos atque sed debitis eum deleniti cumque saepe aut voluptatibus, dolores commodi corporis quibusdam
          numquam perferendis, molestias tenetur suscipit!</p>
        <p>Check out these photos from our latest event!</p>
        <img src="https://plus.unsplash.com/premium_photo-1709247069711-068d383b8497?q=80&w=2970&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          style={{ width: "35%" }}
          alt="Kickball outing" />

        <img src="https://plus.unsplash.com/premium_photo-1661429511577-b165fc04718f?q=80&w=2971&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          style={{ width: "35%" }}
          alt="Happy Hour" />
      </section>

      {/* name input & button */}
      <div style={{ marginTop: '20px' }}>
        <TextField label="Your name" inputRef={inputRef} variant="outlined" />
        <Button variant="contained" sx={{ ml: 1 }} onClick={handleClick}>
          Update Title
        </Button>
      </div>
    </main>
  );
};

export default Main;

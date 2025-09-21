import './App.css';
import { useState } from 'react';

function App() {
  const [formdata, setfromdata] = useState({
    firstname: "",lastname:"",email:"",country:"India",streetaddress:"",city:"",state:"",postalcode:"",comments:false,candidates:false,offers:false,pushnotification:""
  })
  function changehandler(event) {
        const{name,value,checked,type} = event.target;
        setfromdata((pre)=>({...pre,[name]:type === "checkbox" ? checked:value}));
  }
  function submithandler(event){
    event.preventDefault();
    console.log("finally printing the form data")
    console.log(formdata);
  }
  return (
    <div className='App'>
      <h1>Form</h1>
      <form onSubmit={submithandler}>
        <label htmlFor='firstname'>First Name</label>
        <input type="text"
          name="firstname"
          id="firstname"
          placeholder="enter first name"
          value={formdata.firstname}
          onChange={changehandler}
        />
        <br></br>
        <label htmlFor='lastname'>Last Name</label>
        <input type="text"
          name="lastname"
          id="lastname"
          placeholder="enter last name"
          value={formdata.lastname}
          onChange={changehandler}
        />
        <br/>
        <label htmlFor='email'>Email</label>
        <input type="text"
          name="email"
          id="email"
          placeholder="enter email"
          value={formdata.email}
          onChange={changehandler}
        />
        <br/>
        <label>Country</label>
        <select
        id='country'
        name='country'
        value={formdata.country}
        onChange={changehandler}
        >
          <option>India</option>
          <option>United States</option>
          <option>Canada</option>
          <option>Nepal</option>
          <option>Iraq</option>
          <option>Israile</option>
        </select>
        <br></br>
        <label htmlFor='streetaddress'>streetaddress</label>
        <input type="text"
          name="streetaddress"
          id="streetaddress"
          placeholder="Hariharpur"
          value={formdata.streetaddress}
          onChange={changehandler}
        />
        <br></br>
        <label htmlFor='state'>state</label>
        <input type="text"
          name="state"
          id="state"
          placeholder="Uttar Pradesh"
          value={formdata.state}
          onChange={changehandler}
        />
        <br></br>
        <label htmlFor='city'>city</label>
        <input type="text"
          name="city"
          id="city"
          placeholder="Bahraich"
          value={formdata.city}
          onChange={changehandler}
        />
        <br></br>
        <label htmlFor='postalcode'>Zip/Postal Code</label>
        <input type="text"
          name="postalcode"
          id="postalcode"
          placeholder="110077"
          value={formdata.postalcode}
          onChange={changehandler}
        />
        <fieldset>
          <legend>By Email</legend>
          <input
          id='comments'
          name='comments'
          type='checkbox'
          checked={formdata.comments}
          onChange={changehandler}
          />
          <div>
            <label htmlFor='comments'>Comments</label>
            <p>get notified when someone post comments</p>
          </div>
          <input
          id='offers'
          name='offers'
          type='checkbox'
          checked={formdata.offers}
          onChange={changehandler}
          />
          <div>
            <label htmlFor='offers'>offer</label>
            <p>get notified when someone post offers</p>
          </div>
          <input
          id='candidates'
          name='candidates'
          type='checkbox'
          checked={formdata.candidates}
          onChange={changehandler}
          />
          <div>
            <label htmlFor='candidates'>candidates</label>
            <p>get notified when someone post comments</p>
          </div>
        </fieldset>
        <fieldset>
          <legend>Push Notifications</legend>
          <p>These are delivered via SMS to your mobile phone</p>
          <input
          type='radio'
          id='pusheverything'
          name='pushnotification'
          value="everything"
          onChange={changehandler}
          />
          <label htmlFor='pusheverything'>Everything</label>
          <br/>
          <input
          type='radio'
          id='pushemail'
          name='pushnotification'
          value="same as email"
          onChange={changehandler}
          />
          <label htmlFor='pushemail'>Same as Email</label>
          <br/>
          <input
          type='radio'
          id='pushnothing'
          name='pushnotification'
          value="no push notifications"
          onChange={changehandler}
          />
          <label htmlFor='pushnothing'>No Push Notifications</label>
        </fieldset>
        <button>Save</button>
      </form>

    </div>
  );
}

export default App;

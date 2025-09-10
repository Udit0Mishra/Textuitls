import React , {useState} from 'react'
import PropTypes from 'prop-types'

let count =0;
export default function TextForm(props) {
       const [text,setText] = useState("Enter text here");
       const [search,setsearch] = useState("");
        const [count,setcount] = useState("");
       const handleOnUpClick = ()=>{
        let newText = text.toUpperCase();
         setText(newText)
       }

       const handleOnLoClick = ()=>{
        let newText = text.toLowerCase();
         setText(newText)
       }
       const findWord =()=>{
            let match = (text.match(new RegExp(search,"gi"))|| []).length
            setcount(match)
       }
       const handleOnChange = (event)=>{
        console.log("on change")
        setText(event.target.value)
       }
       const handleonClick = (event)=>{
        console.log("on change")
        setsearch(event.target.value)
       }
  return (
   <> 
<div className="mb-3">
  <label htmlFor="exampleFormControlTextarea1" className="form-label" ><h2>{props.texta}</h2></label>
  <textarea className="form-control" value = {text} id="exampleFormControlTextarea1" rows="10" onChange={handleOnChange}></textarea>
</div>
    <div className="container">
    <button type="button" className="btn btn-outline-primary mx-1" onClick={handleOnUpClick} >To UpperCase</button>
    <button type="button" className="btn btn-outline-primary mx-1" onClick={handleOnLoClick} >To LowerCase</button>
    <input className="form-control me-2 w-25" type="search" value={search} onChange={handleonClick} placeholder="Count the Number of Occurance" aria-label="Search"/>
    <button className="btn btn-outline-primary" type="submit" onClick={findWord}>Search</button>
    <p>Number of Occurance of word is {count}</p>
    </div>
    <h2 className='my-3'>Summary of The Text</h2>
    <p> Words {text.split(" ").length} and Charaters {text.length}</p>
    <h2>Preview</h2>
    {text}
    </>
  )
}
TextForm.propTypes={
    texta: PropTypes.string.isRequired,
}

TextForm.defaultProps = {
        texta: "Your Text",
};

import React , {useState} from 'react'
import PropTypes from 'prop-types'

export default function TextForm(props) {
  const [text,setText] = useState("Enter text here");
  const [search,setsearch] = useState("");
  const [count,setcount] = useState("");

  const handleOnUpClick = ()=>{
    let newText = text.toUpperCase();
    setText(newText)
    props.showAlert("Text change to Upper Case " , "success")
  }

  const handleOnLoClick = ()=>{
    let newText = text.toLowerCase();
    setText(newText)
    props.showAlert("Text change to Lower Case " , "success")

  }
  const checkWord =()=>{
    if (search.trim() !== ""){
      findWord();
    }
    else 
    {
      props.showAlert("Enter something to search","danger ")
    }
  }
  const findWord =()=>{
    let match = (text.match(new RegExp(search,"gi"))|| []).length
    setcount(match)
    if(match){
          props.showAlert("Found " , "success")
    }
    else{
          props.showAlert("Not Found " , "danger")

    }
  } 
  const handleOnCopy = ()=>{
    navigator.clipboard.writeText(text);
    props.showAlert("Copied " , "success")

  }

  const handleOnChange = (event)=>{
    setText(event.target.value)
  }

  const handleonClick = (event)=>{
    setsearch(event.target.value)
  }

  return (
    <> 
      <div className="mb-3">
        <label htmlFor="exampleFormControlTextarea1" className="form-label">
          <h2 style={{color : props.mode === "light" ? "black" : "white"}}>
            {props.texta}
          </h2>
        </label>
        <textarea 
          className="form-control" 
          style={{backgroundColor : props.mode === "light" ? "white" : "grey", color: props.mode === "light" ? "black" : "white"}}
          value={text} 
          id="exampleFormControlTextarea1" 
          rows="10" 
          onChange={handleOnChange}>
        </textarea>
      </div>

      <div className="container" style={{color : props.mode === "dark" ? "white" : "black"}}>
        <div className="d-flex flex-wrap align-items-center">
          <button type="button" className="btn btn-outline-primary mx-1 my-2" onClick={handleOnUpClick}>
            To UpperCase
          </button>
          <button type="button" className="btn btn-outline-primary mx-1 my-2" onClick={handleOnLoClick}>
            To LowerCase
          </button>
          <button type="button" className="btn btn-outline-primary mx-1 my-2" onClick={handleOnCopy}>
            Copy Text
          </button>

          {/* Search box + button inline */}
          <div className="d-flex mx-1 my-2" style={{maxWidth:"300px"}}>
            <input 
              className="form-control me-2"
              style={{backgroundColor : props.mode === "light" ? "white" : "grey", color: props.mode === "light" ? "black" : "white"}}
              type="search" 
              value={search} 
              onChange={handleonClick} 
              placeholder="Count Occurrences" 
              aria-label="Search"
            />
            <button className="btn btn-outline-primary" type="submit" onClick={checkWord}>
              Search
            </button>
          </div>
        </div>

        <p className="my-2">Number of Occurrence of word is {count}</p>
      </div>

      <div style={{color : props.mode === "dark" ? "white" : "black"}}>
        <h2 className='my-3'>Summary of The Text</h2>  
        <p>Words {text.trim().split(/\s+/).filter((el)=>el.length!==0).length} and Characters {text.length}</p>
        <h2>Preview</h2>
        <p>{text}</p>
      </div>
    </> 
  )
}

TextForm.propTypes = {
  texta: PropTypes.string.isRequired,
}

TextForm.defaultProps = {
  texta: "Your Text",
};

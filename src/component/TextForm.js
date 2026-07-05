import React, {useState} from 'react'

export default function TextForm({ heading, mode, showAlert}) {
    const handleUpperCase = () => {
        let newText = text.toUpperCase();
        setText(newText)
        showAlert("Converted to Uppercase!", "success")
    };

    const handleLowerCase = () => {
        let newText = text.toLowerCase();
        setText(newText)
        showAlert("Converted to Lowercase!", "success")
    };

    const handleClearClick = () => {
        let newText = "";
        setText(newText)
        showAlert("Text cleared!", "success")
    };

    const handleOnChange = (event) => {
        setText(event.target.value)
    };

    const handleCopy = async () => {
        await navigator.clipboard.writeText(text);
        showAlert("Copied to clipboard!", "success");
    };

    const removeExtraSpaces = () => {
        let newText = text.trim().split(/\s+/).join(" ");
        setText(newText);
        showAlert("Extra Space Removed!", "success");
    };

    const capitalizeEachWord = () => {
        let newText = text
            .trim()
            .split(/\s+/)
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");

        setText(newText);
        showAlert("Capitalized Each Word!", "success");
    };

    const [text, setText] = useState('');
    const words = text.trim().split(/\s+/).filter(Boolean);
    const wordCount = text.trim() === "" ? 0 : words.length;
    const characterCount = text.length;
    const readingTime = (wordCount * 0.008).toFixed(2);

    return (
    <>
        <div className="container" style={{color: mode === "dark" ? "white" : "black"}}>
            <h1 className="mb-3">{heading}</h1>
            <div className="mb-3">
                <textarea placeholder="Enter your text here..." aria-label="Text input" className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: mode==='dark'?'#13466e':'white', color: mode ==='dark'?'white':'#042743' }} id="myBox" rows="8"></textarea>
            </div>
            <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick= {handleUpperCase}>Convert to Uppercase</button>
            <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick= {handleLowerCase}>Convert to Lowercase</button>
            <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick= {removeExtraSpaces}>Remove Extra Space</button>
            <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick= {handleCopy}>Copy Text</button>
            <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick= {handleClearClick}>Clear Text</button>
            <button disabled={text.length===0} className="btn btn-primary mx-1 my-1" onClick= {capitalizeEachWord}>Capitalized Each Text</button>
        </div>

        <div className="container my-3" style={{color: mode === "dark" ? "white" : "black" }}>
            <h1>Your Text Summary</h1>
            <p>{wordCount} Words and {characterCount} Characters</p>
            <p>{readingTime} Minute to Read</p>

            <h2>Preview</h2>
            <p>{text.length > 0 ? text : "Nothing to preview"}</p>
        </div>
    </>
  )
};

import React, { useActionState, useState } from 'react'

const App = () => {
    const [ length ,setLength ] = useState(0);
    const [upper , setUpper] = useState(false);
    const [lower , setLower] = useState(false);
    const [number , setNumber] = useState(false);
    const [special , setSpecial] = useState(false);
    const [output , setOutput] = useState("");
    const [password , setPassword] = useState("");
    const [erroemag1 , setErrormsg1] = useState(false);
    const [errormsg2 , setErrormsg2] = useState(false);
    const [copied , setCopied] = useState(false);


    const genarate = () =>{
         setCopied(false)
        if(length == 0 || length < 0){
            setErrormsg1(true);
            setOutput("");
            return;
        }
        setErrormsg1(false);
         if(!upper && !lower && !number && !special){
            setErrormsg2(true);
             setOutput("");
            return;
        }
        setErrormsg2(false)
        

        const Upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const Lower ="abcdefghijklmnopqrstuvwxyz";
        const Number = "1234567890";
        const Special = "!@#$%^&*()";

        let charset = "";
        if(upper) charset += Upper;
        if(lower) charset += Lower;
        if(number) charset += Number;
        if(special) charset += Special;

       
        let passcode = "";
        for(let i=0 ;i < length ;i++){
        const random = Math.floor(Math.random() * charset.length);
        passcode += charset[random];
        setPassword(passcode);
        }
      setOutput(passcode);
    }

   const handlecpy = ()=>{
    navigator.clipboard.writeText(password);
    setCopied(true);
  }
  return (
    <>
     <div className="container">
        <h1>Password Genarator</h1>
        <div className="input-field">
            <label htmlFor="input">Enter the password length</label>
            <input type="number" id='input' value={length} onChange={(e)=>setLength(e.target.value)}/>
            {erroemag1 &&<span id='err'>Enter the valid length !</span>}
        </div>
        <div className="input-groups">
            <div className="fields">
                <input type="checkbox" id="uppercase" onChange={(e) => setUpper(e.target.checked)}/>
                <label htmlFor="uppercase">Include Uppercase</label>
            </div>
            <div className="fields">
                <input type="checkbox" id="lowercase" onChange={(e) => setLower(e.target.checked)}/>
                <label htmlFor="lowercase">Include Lowercase</label>
            </div>
            <div className="fields">
                <input type="checkbox" id="numbers" onChange={(e) => setNumber(e.target.checked)}/>
                <label htmlFor="numbers">Include Numbers</label>
            </div>
            <div className="fields">
                <input type="checkbox" id="special" onChange={(e) => setSpecial(e.target.checked)}/>
                <label htmlFor="special">include Special Character</label>
            </div>
            {errormsg2 &&<span id='err-2'>kindly choose atleast one preference</span>}
        </div>
        <button onClick={genarate}>Genarate Password</button>
        <div className="output-field">
            <input type="text" readOnly value={output}/>
            <button onClick={handlecpy}>copy</button>
        </div>
        {copied && <p id="cpy">Password Copied !</p>}
     </div>
    </>
  )
}

export default App;
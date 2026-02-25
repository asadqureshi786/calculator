import { useState } from "react";

export default function Calc() {
 
 const [display, setDisplay] = useState("0");
 const [keys, setKeys] = useState([
  { value: "C", type: "clear" },
  { value: "+/-", type: "sign" },
    { value: "%", type: "percent" },
    { value: "÷", type: "operator" },
    { value: "7", type: "number" },
    { value: "8", type: "number" },
    { value: "9", type: "number" },
    { value: "x", type: "operator" },
    { value: "4", type: "number" },
    { value: "5", type: "number" },
    { value: "6", type: "number" },
    { value: "-", type: "operator" },
    { value: "1", type: "number" },
    { value: "2", type: "number" },
    { value: "3", type: "number" },
    { value: "+", type: "operator" },
    { value: "0", type: "number" },
    { value: ".", type: "decimal" },
    { value: "=", type: "equal" },
 ]);



 const handleClick = (value) =>{
    if(display === "0" && value !== "."){
        setDisplay(value)
    }else{
        setDisplay( display + value)
    }
 }

 const removeLastChar = () =>{
    setDisplay(display.slice(0, -1));
 }

 const calculate = () =>{
    try {
        const result = eval(display.replace("x", "*").replace("÷", "/"));
        setDisplay(result.toString());
    } catch (error) {
        setDisplay("Error");
    }
 }
  return (
   <>
    <div className="h-dvh w-full bg-slate-900 flex justify-center items-center" >
        <div className="container w-2/12 border border-slate-700  rounded-sm p-2.5">
            <div className="bg-slate-800 w-full h-10 rounded-sm text-slate-300 flex items-center justify-end px-4 text-lg" >{display}</div>
            <ul className="grid grid-cols-4 mt-2 gap-2">
                {
                    keys.map((key,index)=>(
                        <li className="w-full" >
                            <button  className="bg-slate-600 w-full rounded-sm py-1 text-sm flex items-center justify-center cursor-pointer hover:bg-slate-700 text-slate-300" onClick={()=> (key.value === '=' ? calculate() : key.value === 'C' ? removeLastChar() :  handleClick(key.value) ) }>{key.value}</button>
                        </li>
                    ))
                }
            </ul>
            <button className="bg-slate-700 mt-2 w-full rounded-sm py-1.5 text-sm flex items-center justify-center cursor-pointer hover:bg-slate-700 text-slate-300" onClick={()=> setDisplay("0")}>Refresh</button>
        </div>
    </div>
   </>
  );
}

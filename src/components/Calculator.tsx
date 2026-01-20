import { useState, useEffect, useRef } from "react";
import Button from "./Button";

export default function Calculator() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState("0");
  const [showMore, setShowMore] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [showMenu, setShowMenu] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  let pressTimer: number;

  const advancedFunctions = [
    "sin","cos","tan","asin","acos","atan",
    "ln","1/x","x²","x³","√","³√","abs","!"
  ];

  const append = (val: string) => setValue(prev => prev==="0"?val:prev+val);

  const handleInputChange = (val: string) => {
    if (/^[0-9+\-*/×÷.%()]*$/.test(val)) {
      setValue(val);
    }
  };

const inputRef = useRef<HTMLInputElement>(null);

useEffect(() => {
  inputRef.current?.focus();
}, []);


const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (e.key === "Enter" || e.key === "=") {
    e.preventDefault();

    if (result !== "Math Error" && value.trim() !== "") {
      setHistory(prev => [...prev, `${value} = ${result}`]);
      setValue(result);
    }
  }
};

  
  function safeEval(expr: string): string {
  try {
    if (!expr) return "0";

    let sanitized = expr;

    // Replace calculator symbols
    sanitized = sanitized.replace(/×/g, "*").replace(/÷/g, "/");

    // LOG (base 10): log100 → Math.log10(100)
   // log(number) OR lognumber
    sanitized = sanitized.replace(/log\(([^)]+)\)/g, "Math.log10($1)");
    sanitized = sanitized.replace(/log(\d+(\.\d+)?)/g, "Math.log10($1)");


    // PERCENT: 50% → (50/100)
    sanitized = sanitized.replace(/(\d+(\.\d+)?)%/g, "($1/100)");

    // Prevent eval while function is incomplete
    if (/log$/.test(sanitized)) return "0";


    // Remove trailing operators (prevents errors while typing)
    sanitized = sanitized.replace(/[+\-*/.]$/, "");

    if (!sanitized) return "0";

    // eslint-disable-next-line no-eval
    const res = eval(sanitized);

    if (isNaN(res) || !isFinite(res)) return "Math Error";

    return res.toString();
  } catch {
    return "Math Error";
  }
}

useEffect(() => {
  setResult(safeEval(value));
}, [value]);



  const applyFunc = (func: string) => {
    try {
      let num = parseFloat(value);
      let result = 0;
      switch(func){
        case "sin": result=Math.sin(num*Math.PI/180); break;
        case "cos": result=Math.cos(num*Math.PI/180); break;
        case "tan": result=Math.tan(num*Math.PI/180); break;
        case "asin": result=(Math.asin(num)*180)/Math.PI; break;
        case "acos": result=(Math.acos(num)*180)/Math.PI; break;
        case "atan": result=(Math.atan(num)*180)/Math.PI; break;
        case "ln": result=Math.log(num); break;
        case "1/x": result=1/num; break;
        case "x²": result=num**2; break;
        case "x³": result=num**3; break;
        case "√": result=Math.sqrt(num); break;
        case "³√": result=Math.cbrt(num); break;
        case "abs": result=Math.abs(num); break;
        case "!": result=factorial(num); break;
        default: return;
      }
      setValue(result.toString());
      setHistory([...history,`${func}(${num}) = ${result}`]);
    } catch { setValue("Math Error"); }
  };

  const factorial = (n:number)=>{if(n<0)return NaN;if(n<=1)return 1;let res=1;for(let i=2;i<=n;i++)res*=i;return res;};

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className={`${darkMode?"bg-black text-white":"bg-white text-black"} min-h-screen w-screen flex flex-col items-center p-2 sm:p-4 relative`}>

      {/* 3-dot menu top-right outside calculator */}
      <div className="w-full flex justify-end mb-2 relative">
        <button
          className="text-2xl px-2 py-1"
          onClick={() => setShowMenu(prev=>!prev)}
        >
          ⋮
        </button>

        {showMenu && (
          <div className={`absolute right-8 mt-3 w-32  ${darkMode? "bg-gray-900 text-white":"bg-gray-200 text-black"}  p-2 flex flex-col space-y-2`}>
            <Button
              label={darkMode?"Light Mode":"Dark Mode"}
              variant="gray"
              onClick={()=>{
                toggleDarkMode();
                setShowMenu(false);
              }}
            />
            <Button
              label="History"
              variant="gray"
              onClick={()=>{
                setShowHistory(true);
                setShowMenu(false);
              }}
            />
          </div>
        )}
      </div>

      {/* Calculator Container */}
      <div className={'w-full  ${darkMode?"bg-black text-white":"bg-white text-black"}p-4 '}>
        {/* Enlarged Display */}
        <input
         ref={inputRef}
         className={`
    w-full bg-transparent outline-none text-right font-semibold
    text-5xl
    ${darkMode ? "text-gray-200" : "text-gray-900"}
  `}
         type="text"
         value={value}
         onChange={(e) => handleInputChange(e.target.value)}
         onKeyDown={handleKeyDown}
         placeholder="0"
        
        />
        <div className="h-16 text-right text-4xl text-orange-500 overflow-hidden">
        {result}
        
        
      </div>   
        {/* Advanced panel */}
        {showMore && (
          <div className="grid grid-cols-5 gap-1 mb-3 max-h-40 overflow-y-auto">
            {advancedFunctions.map(fn=>(
              <Button key={fn} label={fn} variant="gray" onClick={()=>applyFunc(fn)} />
            ))}
          </div>
        )}

        {/* Main buttons */}
        <div className="grid grid-cols-4 gap-2">
          <Button
            label="DEL" span={2} variant="gray"
            onMouseDown={()=>{pressTimer=window.setTimeout(()=>setValue("0"),600);}}
            onMouseUp={()=>{clearTimeout(pressTimer); setValue(prev=>prev.length<=1?"0":prev.slice(0,-1));}}
            onTouchStart={()=>{pressTimer=window.setTimeout(()=>setValue("0"),600);}}
            onTouchEnd={()=>{clearTimeout(pressTimer); setValue(prev=>prev.length<=1?"0":prev.slice(0,-1));}}
          />
          
          <Button label="7" onClick={()=>append("7")}/>
          <Button label="8" onClick={()=>append("8")}/>
          <Button label="9" onClick={()=>append("9")}/>
          <Button label="−" variant="orange" onClick={()=>append("-")}/>

          <Button label="4" onClick={()=>append("4")}/>
          <Button label="5" onClick={()=>append("5")}/>
          <Button label="6" onClick={()=>append("6")}/>
          <Button label="+" variant="orange" onClick={()=>append("+")}/>

          <Button label="1" onClick={()=>append("1")}/>
          <Button label="2" onClick={()=>append("2")}/>
          <Button label="3" onClick={()=>append("3")}/>
          <Button label="×" variant="orange" onClick={()=>append("×")}/>
          

          <Button label="÷" variant="orange" onClick={()=>append("÷")}/>
          <Button label="0" span={2} onClick={()=>append("0")}/>
          
          


          <Button label="." onClick={()=>append(".")}/>
          <Button label="%" variant="orange" onClick={()=>append("%")}/>
          <Button label="log" variant="orange" onClick={()=>append("log")}/>
          <Button label="=" variant="orange" onClick={() => {
           setHistory(prev => [...prev, `${value} = ${result}`]);
           setValue(result)
          }}
          />
          <Button label="More" variant="gray" onClick={()=>setShowMore(prev=>!prev)}/>
        </div>
      </div>

      {/* History overlay */}
     {/* History overlay */}
{showHistory && (
  <div className="absolute inset-0 bg-black bg-opacity-100 flex flex-col p-4 overflow-y-auto z-50 rounded-2xl">
    
    {/* Header */}
    <div className="flex justify-between items-center mb-3">
      <div className="text-white font-bold text-lg">History</div>
      <div className="font-bold">
      <Button
        label="Clear"
        variant="gray"
        onClick={() => {
          if (history.length === 0) return;
          if (confirm("Clear all history?")) {
            setHistory([]);
          }
        }}
      />
      </div>
    </div>

    {/* History items */}
    <div className="flex-1 space-y-2 overflow-y-auto">
      {history.length === 0 && (
        <div className="text-gray-100 text-center mt-10">
          No history yet
        </div>
      )}

      {history.map((h, i) => (
        <div
          key={i}
          className="flex justify-between items-center bg-gray-700 rounded p-2"
        >
          {/* Click to reuse */}
          <div
            className="cursor-pointer flex-1"
            onClick={() => setValue(h.split(" = ")[0] || "0")}
          >
            {h}
          </div>

          {/* Delete single item */}
          <button
            className="ml-2 text-yellow-100 font-bold text-lg"
            onClick={() =>
              setHistory(prev => prev.filter((_, idx) => idx !== i))
            }
          >
            ✕
          </button>
        </div>
      ))}
    </div>

    {/* Close */}
    <div className="mt-4 font-bold">
      <Button
        label="Close"
        variant="orange"
        onClick={() => setShowHistory(false)}
      />
    </div>
  </div>
)}

    </div>
  );
}

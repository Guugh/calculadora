import { useState } from "react"
import { Button } from "./Components/Button";


function App() {
  const [visor, setVisor] = useState(0);

  return (
    <>
    <div class="grid place-items-center h-screen">
        <div className="bg-indigo-300 h-200 w-150 border-solid border-indigo-500 border-10 rounded-md grid grid-cols-4 grid-rows-5 px-20 " > 
            
            <div className="col-span-4 bg-indigo-400 border-solid border-indigo-500 border-10 rounded-md m-10 h-20 flex items-center p-1 font-extrabold text-3xl">{visor}</div> 
            <Button></Button><Button></Button><Button></Button><Button></Button><Button></Button><Button></Button><Button></Button><Button></Button><Button></Button><Button></Button><Button></Button><Button></Button><Button></Button><Button></Button><Button></Button><Button></Button>
         </div>
         
    </div>
         
      

      

    
    
    </>
  )
}

export default App

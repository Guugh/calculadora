import { useState } from "react"
import { Button } from "./Components/Button";


function App() {
  const [visor, setVisor] = useState(0);

  return (
    <>
      <div className="grid place-items-center h-screen bg-indigo-300">
        <div className=" p-5 bg-white rounded-2xl">
          <div className="grid grid-cols-4 grid-rows-5 gap-5">

            <Button>C</Button>
            <Button>%</Button>
            <Button>√</Button>
            <Button>%</Button>
            <Button>1</Button>
            <Button>2</Button>
            <Button>3</Button>
            <Button>x</Button>
            <Button>4</Button>
            <Button>5</Button>
            <Button>6</Button>
            <Button>-</Button>
            <Button>7</Button>
            <Button>8</Button>
            <Button>9</Button>
            <Button>+</Button>
            <Button>0</Button>
            <Button>.</Button>
            <Button>=</Button>
          </div>
        </div>


      </div>







    </>
  )
}

export default App

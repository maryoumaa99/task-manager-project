import NewTaskForm from "./components/form/newTask";
import "./globals.css"
import Gifooo from "./new/gif";


export default function Home() {
  return (
    <>
    <div className="h-screen flex justify-center items-center bg-blue-100 ">

    {/* CONTAINER */}
      <div className="mainCard          
           w-full
           h-screen
           bg-white
           flex flex-col
           md:flex-row
           md:w-[80%]
           md:h-[85vh]
           lg:h-[85vh]
           xl:h-[85vh]
           xl:w-[70%]
           md:rounded-[2.2vw]
           overflow-hidden
           items-center
           " >

      {/* CALC SIDE */}
        <div className="calculate box
           bg-white flex-column items-center">
          <div className="
          p-10">
              <NewTaskForm/>

          </div>

        </div>

    {/* RESULT SIDE */}
        <div className="result box
          bg-blue-300
          md:rounded-bl-[5vw]
          flex justify-center align-center
          ">
            <div>
                <Gifooo/>
               
            </div>
        </div>
      </div>
    </div>
      
 
    
    </>
  );
}

import { useState } from 'react'
import axios from 'axios';
import * as XLSX from "xlsx"



function App() {

  const [msg,setmsg] = useState("")
  const [status,setstatus] = useState(false)
  const [emailList,setEmailList] = useState([])

  function handlemsg(evt)
  {
    setmsg(evt.target.value)
  }

  function handelfile(event){
    const file = event.target.files[0];
  console.log(file)

  const reader = new FileReader();

  reader.onload = function (event) {
    const data = event.target.result;
    const workbook = XLSX.read(data, { type: "binary" }); // ✅ correct function
    const sheetName = workbook.SheetNames[0]
    const worksheet = workbook.Sheets[sheetName]
    const emailList = XLSX.utils.sheet_to_json(worksheet,{header:'A'})
    const totalemail = emailList.map(function(item){return item.A})
    console.log(totalemail)
    setEmailList(totalemail)
  };

  reader.readAsBinaryString(file); // ✅ read as binary

  }

  function send(){
    setstatus(true)
    axios.post("http://localhost:3000/sendemail",{msg:msg,emailList:emailList})
    .then(function(data){
      if(data.data === true)
      {
        alert("Email Sent Successfully")
        setstatus(false)
      }
      else{
        alert("Failed")
      }
    })

  }


  return (
    <div>
      <div className='bg-emerald-900 text-white text-center'>
        <h1 className='text-2xl font-medium px-5 py-3'>BulkMail</h1>
      </div>

      <div className='bg-emerald-700 text-white text-center'>
        <h1 className='font-medium px-5 py-3'>We can help your business with sending multiple emails at once</h1>
        </div>

        <div className='bg-emerald-500 text-white text-center'>
        <h1 className='font-medium px-5 py-3'>Drag and Drop</h1>
        </div>

        <div className='bg-gray-50 flex flex-col items-center text-gray-900  px-5 py-3'>
          <textarea onChange={handlemsg} value={msg} className='w-[80%] h-32 py-2 px-3 outline-none border-2 border-emerald-600 rounded-md shadow-sm'placeholder='Enter the email text ....'></textarea>

          <div>
            <input type="file" onChange={handelfile} className='border-4 border-dashed border-emerald-600 py-4 px-4 mt-5 mb-3 rounded-md bg-white shadow'/>
          </div>
          <p className='text-gray-700 font-medium'>Total Emails in the file: {emailList.length} </p>

            <button onClick={send} className='mt-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2 px-4 rounded-md shadow-md'>{status?"Sending...":"Send"}</button>

          
        </div>

        <div className='bg-emerald-300 text-white text-center p-6'>
        </div>

        <div className='bg-emerald-200 text-white text-center p-6'>
    
        </div>

    </div>

  )
}

export default App

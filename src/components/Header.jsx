import React, { useState } from 'react';
import Sticky from './Sticky';

const Header = () => {

     const [showModal, setShowModal] = useState(false);
  const [note, setNote] = useState('');          
  const [stickyContent, setStickyContent] = useState('');  

  const handlePost = () => {
    setStickyContent(note); 
    setShowModal(false);     
                
  };







  return (
   <>
    <header className="flex items-center justify-between py-4 px-4 lg:px-20">
  <h1 className="text-3xl md:text-4xl lg:text-5xl font-light m-0">TASKly</h1>


  <nav className="md:flex items-center gap-12">
    <a href="#" className="text-base 
    tracking-wider-transition-colors hover:text-gray-300 z-50">NEW TASK</a>

     <a href="#" className="text-base 
    tracking-wider-transition-colors hover:text-gray-300 z-50" onClick={() => setShowModal(true)}>STICKY</a>

     <a href="#" className="text-base 
    tracking-wider-transition-colors hover:text-gray-300 z-50">MANAGE TASKS</a>


    <button className="bg-gray-200 text-gray-800 px-5 py-2 rounded-full font-semibold font-sans hover:bg-gray-400 transition-colors">
  hie NIKI
    </button>

  </nav>
</header>

{/* modal */}
    {showModal && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
        <div className="bg-white p-6 rounded-lg w-80">
          <h2 className="text-xl font-semibold mb-4">Write your note</h2>
          <textarea 
            className="w-full h-24 p-2 border border-gray-300 rounded mb-4 text-gray-800"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Your note here..."
          ></textarea>
          <div className="flex justify-end">
            <button 
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              onClick={handlePost}
            >
              POST
            </button>
          </div>
        </div>
      </div>
    )}

    {/* sticky note */}
    <Sticky content={stickyContent} />
    </>
     
  )
}

export default Header

import React,{useEffect} from 'react';

const Sticky = ({ content }) => {

    

   
  useEffect(() => {
    console.log("Sticky content:", content);
    console.log("Content type:", typeof content);
    console.log("Content is:", JSON.stringify(content));
  }, [content]);

  return (
  
<div className="fixed top-20 right-6 w-52 h-52 bg-[url('./sticky-note.png')] bg-cover bg-center rounded-md shadow-lg rotate-[-2deg] flex items-center justify-center p-4">
      <p className="text-black text-sm break-words font-bold">
        {String(content) || "No content"}
      </p>
    </div>

  );
};

export default Sticky;

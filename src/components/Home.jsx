import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState();
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();

  function createPaste(){
    const paste = {
      title: title,
      content: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    }
      if(pasteId){
        //update
        dispatch(updateToPastes(paste));
      }
      else {
        //create
        dispatch(addToPastes(paste));
      }

      //after creations  or updations
      setTitle('');
      setValue('');
      setSearchParams({});

  }


  return (
    <div>
      <div className="flex gap-9 items-center justify-between">
        <input
          className="py-2 px-3 rounded-md text-xl"
          type="text"
          placeholder="enter title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={createPaste} className="bg-red-400 py-1 px-2">
          {pasteId ? "Update My Paste" : " Create My Paste"}
        </button>
      </div>
      <div className="mt-3">
        <textarea
          className="bg-zinc-700 w-200  p-3 rounded-md"
          value={value}
          placeholder="enter content here"
          onChange={(e) => setValue(e.target.value)}
          rows={20}
        ></textarea>
      </div>
    </div>
  );
};

export default Home;

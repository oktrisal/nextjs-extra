"use client"
import React from 'react'
type ModalProps = {
    onClose: () => void;
};
export default function Modal({ onClose }: ModalProps) {
  return (
    <div>
    <div className="bg-orange-500 w-[80vh] h-[45vh] flex flex-col gap-4 p-4 rounded-2xl mx-auto ">
        <div className="text-xl font-bold p-4">Modal Title</div>
        <div>
            <input type="text" placeholder="Type something..." className="border  h-30 border-gray-300 rounded-md p-2 w-full"/>
        </div>
        <div>
            <input type="radio" name="option" value="option1" /> Option 1
            <input type="radio" name="option" value="option2" /> Option 2
            <input type="radio" name="option" value="option3" /> Option 3
        </div>
        <div>
            <button onClick={onClose} className="bg-blue-500 text-white px-4 py-2 rounded-md">Submit</button>
        </div>
    </div>
    </div>
    
  )
}

import React from 'react'
import ModalParent from '../modal/ModalParent'

export default function Contact() {
    console.log("gej")
  return (
    <div className = "h-[80vh] bg-amber-200 text-black font-bold">
        contact
        <button className=" mx-auto border bg-white rounded-2xl m-4 p-4">SUMMON MODAL</button>

        <ModalParent />
        </div>
  )
}

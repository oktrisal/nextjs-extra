"use client";

import React, { useState } from "react";
import Modal from "./Modal";

export default function ModalParent() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-10">
      <button
        onClick={() => setIsOpen(true)}
        className="bg-blue-500 text-white px-4 py-2 rounded-md"
      >
        Open Modal
      </button>

      {isOpen && <Modal onClose={() => setIsOpen(false)} />}
    </div>
  );
}

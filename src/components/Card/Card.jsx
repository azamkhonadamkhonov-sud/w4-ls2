import { ChevronRight } from "lucide-react";
import React, { useState } from "react";
import { Button } from "@mui/material";
import Imgs from "../Imgs/Imgs";

export default function Card(props) {
  const { img, name, des, setOpenE, setOpenI, delUser,setDescriptionE,setImgE,setNameE,idx,id } = props;

  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="max-w-sm bg-[#262626] border-t-2 border-yellow-500 overflow-hidden shadow-lg">
      
      <div className="w-[99%] ">
        <Imgs images={img} />
      </div>

      <div className="p-6">
        <h2 className="text-white text-2xl font-bold mb-4">
          {name}
        </h2>

        <p className="text-gray-400 text-sm mb-6">
          {des}
        </p>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center text-white font-bold hover:text-yellow-500 transition-colors"
        >
          Learn more
          <ChevronRight
            className={`ml-2 transform transition-transform ${
              isOpen ? "rotate-90" : ""
            }`}
          />
        </button>

        <div
          className={`flex gap-2 mt-4 transition-all duration-300 overflow-hidden ${
            isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <Button
            variant="contained"
            onClick={delUser}
            sx={{ bgcolor: "#FCD54C", color: "black" }}
          >
            Delete
          </Button>

          <Button
            onClick={() => {
              setOpenE(true)
              setNameE(name)
              setDescriptionE(des)
              setImgE(img)
              idx(id)
            }}
            variant="contained"
            sx={{ bgcolor: "#FCD54C", color: "black" }}
          >
            Edit
          </Button>

          <Button
            onClick={() => setOpenI(true)}
            variant="contained"
            sx={{ bgcolor: "#FCD54C", color: "black" }}
          >
            Info
          </Button>
        </div>
      </div>
    </div>
  );
}
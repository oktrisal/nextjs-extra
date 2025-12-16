import Image from "next/image";
import ModalParent from "./modal/ModalParent";

export default function Home() {
  console.log("home page")
  return (
<div className = "h-[80vh] bg-amber-200">
  <ModalParent />
</div>
  );
}

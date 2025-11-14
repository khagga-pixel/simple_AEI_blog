import Link from "next/link"

export default function Nav(){
    return(
        <nav className="font-semibold text-black flex flex-wrap w-screen justify-end items-end gap-4">
            <div className="linkContainer active">
                <Link className="borA"  href="#">Home</Link>
                <div className="line"></div>
            </div>
            <div className="linkContainer">
                <Link className="borA"  href="#about" scroll={true} >About AEI</Link>
                <div className="line"></div>
            </div>
        </nav>
    )
}
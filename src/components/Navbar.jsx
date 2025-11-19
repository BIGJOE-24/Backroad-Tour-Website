import logo from "../images/logo.svg"
import { pageLinks, socialLinks } from "../data"; 
import { useState } from "react";
import { FiMenu } from "react-icons/fi";


const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleIncrease = () => {
    // setIsMenuOpen(!isMenuOpen);
    // console.log(handleIncrease);

    setIsMenuOpen((prev) => {
      console.log(!prev);
      return !prev;
    });
  };


 
  // DELETE LATER - JUST FOR PRACTISE - I did this at Dirans place in the month of Nov

  // const [isNavBar, setIsNavBar] = useState(false);

  // const handleMenu = () =>{
  //   setIsNavBar(!isNavBar);
  //   // console.log(isMenuOpen);
  //   setIsNavBar((prev) => {
  //     console.log(!prev);
  //     return !prev;
  //   });
  // };



  return (
    <nav className="bg-white h-16 shadow-md fixed top-0 left-0 w-full z-30">
      <div className="max-w-6xl w-[90%] mx-auto flex justify-between items-center h-full">
        <div className="flex flex-grow-1 lg:flex-grow-0 items-center justify-between">
          <img src={logo} alt="Logo"/>
          <button className="lg:hidden text-2xl cursor-pointer text-primary-5 font-semibold" onClick={handleIncrease}>
            <FiMenu className="text-3xl font-bold text-primary-5" />
          </button> 
        </div>

        <ul className={`lg:flex lg:space-x-5 lg:items-center top-16 left-0 lg:static fixed transition-all bg-white shadow-lg lg:shadow-none duration-300 w-[250px] lg:w-fit h-screen lg:h-fit p-3 lg:p-0 z-10 space-y-5 lg:space-y-0 lg:translate-x-0
          ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
          {  
            pageLinks.map((pageLink) => {
              const {id, text, href} = pageLink;
              return(
                <li key={id} className="h-12 w-full lg:h-fit lg:w-fit">
                  <a href={href} className="lg:px-0 lg:py-0 capitalize tracking-wide transition-all text-grey-1 text-lg   hover:text-primary-1 hover:bg-primary-8 lg:hover:bg-transparent lg:hover:text-primary-5 flex w-full h-full items-center pl-2 lg:pl-0">{text}</a>
                </li>
              );
            })
          } 
        </ul>

        <ul className="lg:flex items-center space-x-4 hidden">
          {
            socialLinks.map((socialLink) => {
              const {id, href, icon} = socialLink;
              return(
                <li key={id}>
                  <a href={href} className="text-lg mr-1.5 text-primary-5 hover:text-primary-8 transition-all duration-300">
                  <i class={icon}></i>
                  </a>
                </li>
              );
            })
          }
        </ul>

      </div>
    </nav>





    // <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-10 h-[4rem] flex items-center bg-primary-5">
    //   <div className="w-[90vw] max-w-[1170px] mx-auto lg:flex lg:justify-between lg:items-center h-full">
    //     <div className="flex justify-between items-center lg:p-0 h-full ">
    //       <img src={logo} className="nav-logo" alt="backroads" />
    //       <button type="button" className="bg-[transparent] border-none outline-none text-[1.5rem] text-primary-5 cursor-pointer lg:hidden hover:scale-110"  id="nav-toggle" onClick={handleIncrease} >
    //         <i className="fas fa-bars"></i>
    //       </button>
    //     </div>

    //   <ul className={`h-0 overflow-hidden transition-all duration-300 lg:h-auto lg:flex ${isMenuOpen ? "h-auto z-0 fixed top-[4rem] shadow-md bg:white w-[250px] " : "h-0"} `} id="nav-links">
    //       {
    //         pageLinks.map((pageLink)=> {
    //             const{ id, text, href } = pageLink;
    //           return (
    //             <li key={id}>
    //               <a
    //                 href={href}
    //                 className="block py-3 px-6 capitalize tracking-wide transition-all text-grey-1 cursor-pointer text-base hover:text-primary-1 hover:bg-primary-8 hover:pl-[2.5rem] lg:p-0 lg:hover:p-0 lg:hover:text-primary-5 lg:hover:bg-transparent mr-2">
    //                 {text}
    //               </a>
    //             </li>
    //           );
    //         })
    //       }
    //     </ul>

    //     <ul className="hidden lg:flex">
    //       {
    //         socialLinks.map((socialLink)=>{
    //           const{id, href, icon} = socialLink;
    //           return (
    //             <li key={id}>
    //               <a href={href} target="_blank" className="mr-2.5 text-primary-5 text-base transition-all duration-all hover:text-primary-8">
    //                 <i className={icon}></i>
    //               </a>
    //             </li>
    //           );
    //         })
    //       }
    //     </ul>

    //   </div>
    // </nav>
  );
}
export default Navbar;
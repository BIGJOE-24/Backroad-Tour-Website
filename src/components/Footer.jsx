import { pageLinks, socialLinks } from "../data";

const Footer = () => {
  return (
    <footer className="bg-grey-1 text-center px-8 py-20">
      <ul className="flex justify-center mb-6 flex-wrap">

        {
          pageLinks.map(({id, text, href}) => {
            return (
              <li key={id}>
                <a href={href} className="text-white capitalize text-base mr-4 tracking-wider transition-all duration-300 hover:text-primary-5">
                  {text}
                </a>
              </li>
            );
          })
        }
     
      </ul>

      <ul className="flex justify-center mb-6 flex-wrap">
        {
          socialLinks.map(({id, href, icon})=>{
            return (
              <li key={id}>
                <a
                  href={href}
                  target="_blank"
                  className="text-3xl mr-[1rem] text-white transition-colors duration-300 hover:text-primary-5"
                >
                  <i className={icon}></i>
                </a>
              </li>
            );
          })
        }
      </ul>
      <p className="capitalize tracking-wide text-white">
        copyright &copy; Backroads travel tours company
        <span id="date" className="ml-[0.5rem]">{new Date().getFullYear()}</span> all rights reserved
      </p>
    </footer>
  );
}
export default Footer;
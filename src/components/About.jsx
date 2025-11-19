import aboutImg from "../images/about.jpeg";

const About = () => {
  return (
    <section className="section" id="about">
      <div className="text-center mt-16">
        <h2 className="uppercase text-grey-1 lg:text-5xl text-3xl font-bold">
          about <span className="text-primary-5">us</span>
        </h2>
      </div>



      {/* Delete this later */}
      {/* mx-auto max-w-[1170px] w-[90vw] */}



      <div className="grid lg:grid-cols-2 grid-cols-1 gap-[2rem] max-w-6xl w-[90%] mx-auto mt-20">
        <div className="mb-4 lg:mb-0 lg:after:border-4 lg:after:border-primary-5 lg:after:absolute lg:after:w-full lg:after:h-full lg:after:-top-[1.5rem] lg:after:-left-[1.5rem] lg:relative lg:after:z-0">
          <img src={aboutImg} className="lg:relative lg:z-10" alt="awesome beach" />
        </div>
        <article className="mb-4 lg:mb-0">  
          <h3 className="text-grey-1 text-3xl capitalize font-bold tracking-widest mb-4">explore the difference</h3>
          <p className="text-grey-6 text-base mb-4">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aspernatur 
            quisquam harum nam cumque temporibus explicabo dolorum sapiente odio
            unde dolor?
          </p>
          <p className="text-grey-6 text-base mb-4">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aspernatur
            quisquam harum nam cumque temporibus explicabo dolorum sapiente odio
            unde dolor?
          </p>
          <a href="#" className="uppercase px-3 py-1.5 bg-primary-5 hover:bg-primary-8 text-white tracking-widest inline-block text-md border-2 border-transparent shadow-md hover:text-primary-1 cursor-pointer duration-300 transition">
            read more
          </a>
        </article>
      </div>
    </section>
  );
}
export default About;
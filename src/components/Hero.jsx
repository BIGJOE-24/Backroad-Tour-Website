

const Hero = () => {
  return (
    <section className={`min-h-screen bg-primary-5 items-center justify-center flex lg:bg-[url(/main.jpeg)] lg:bg-no-repeat lg:bg-cover lg:bg-center`} id="home">
      <div className="text-center color-white px-12">
        <h1 className="uppercase md:text-6xl text-4xl text-white font-bold mb-4 tracking-widest">continue exploring</h1>
        <p className="max-w-[35rem] mx-auto text-white tracking-wide mb-8 text-lg">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae
          explicabo debitis est autem dicta.
        </p>
        <a href="#tours" className="uppercase py-4 px-6 text-primary-5 bg-white text-xl hover:bg-transparent hover:text-white hover:border-white border-transparent border-2 transition duration-300 tracking-widest">
          explore tours
        </a>
      </div>
    </section>   
  );
}
export default Hero;
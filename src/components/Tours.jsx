import { tours } from "../data";

const Tours = () => {
  return (
    <section className="py-20 my-16" id="tours">
      <div className="text-center">
        <h2 className="uppercase text-grey-1 font-bold text-3xl lg:text-5xl">
          featured <span className="text-primary-5">tours</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl w-[90%] mx-auto mt-10 gap-[2rem]">
        {
          tours.map(({id, img, title, date, country, duration, cost})=>{
            return (
              <article className="bg-grey-10 shadow-lg hover:scale-[1.02] cursor-pointer transition-all duration-400 mb-[3rem]" key={id}>
                <div className="relative">
                  <img src={img} className="h-[15rem] object-cover w-full" alt="" />
                  <p className="text-primary-1 bg-primary-8 px-2 py-1 mb-0 right-0 bottom-0 capitalize absolute">{date}</p>
                </div>
                <div className="py-[1.25rem] px-[1.5rem]">
                  <div className="flex justify-between flex-wrap">
                    <h4 className="mb-3 leading-3 tracking-wider capitalize font-bold text-grey-1">{title}</h4>
                  </div>
                  <p className="text-grey-7 mb-3 leading-5">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                    Cumque vitae tempore voluptatum maxime reprehenderit eum
                    quod exercitationem fugit, qui corporis.
                  </p>
                  <div className="flex flex-wrap items-center justify-between text-primary-5">
                    <p className="capitalize mb-0 leading-0">
                      <span className="mr-1">
                        <i className="fas fa-map"></i>
                      </span>
                      {country}
                    </p>
                    <p>{duration}</p>
                    <p>${cost}</p>
                  </div>
                </div>
              </article>
            );
          })
        }       
      </div>
    </section>
  );
}
export default Tours;
import { services } from "../data";

const Services = () => {
  return (
    <section className="my-16 py-20 bg-grey-10" id="services">
      <div className="text-center">
        <h2 className="uppercase text-grey-1 lg:text-5xl text-3xl font-bold">
          our <span className="text-primary-5">services</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl w-[90%] gap-2rem mt-10 mx-auto">
        {services.map(({ id, icon, title, text }) => {
          return ( 
            <article className="flex gap-2.5 sm:flex-row flex-col text-center sm:text-left" key={id}>
              <span className="bg-primary-5 text-primary-1 p-3 text-3xl inline-block">
                <i className={icon}></i>
              </span>
              <div className="">
                <h4 className="tracking-wider capitalize font-bold text-grey-1">{title}</h4>
                <p className="text-grey-6">{text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
export default Services;
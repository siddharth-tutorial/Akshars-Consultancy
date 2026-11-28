
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const TestimonialSection = () => {
 const testimonials = [
  {
    name: "Umiya Bags",
    text: "Reliable accounting and tax consultancy services with expert financial guidance for business growth.",
  },
  {
    name: "Devika Enterprise",
    text: "Professional GST consultancy and tax filing services with accurate compliance and timely support.",
  },
  {
    name: "Yogiraj Milk Agency",
    text: "Quality accounting and bookkeeping services for smooth financial management and business compliance.",
  },
  {
    name: "Shree Enterprise",
    text: "Expert tax planning and financial consultancy services with reliable accounting and professional support.",
  },
  {
    name: "Matru Enterprise",
    text: "Trusted financial consultancy and taxation services for better business management and compliance.",
  },
];
  return (
    <section className="relative py-12 md:py-24 text-white overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=80"
          className="w-full h-full object-cover"
          alt="bg"
        />
      </div>

      {/* Black Overlay with subtle blur for readability */}
      <div className="absolute inset-0 bg-black/85 backdrop-blur-[2px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
        {/* Heading */}
        <h4 className="text-[#F5B800] text-xs sm:text-sm font-semibold uppercase tracking-widest mb-2 sm:mb-3">
          Client Reviews & Testimonials
        </h4>

        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-3xl font-bold text-[#fff] mb-3 sm:mb-5 leading-snug sm:leading-tight">
        What Our Clients Say About Akshar Tax Consultancy
        </h2>
        <p className="text-gray-500 text-xs sm:text-sm md:text-base max-w-2xl mb-8 mx-auto leading-relaxed px-2" >Discover how our tax, GST, accounting and financial consultancy services help businesses manage their finances with confidence.</p>

        {/* Swiper Slider */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={16}
          slidesPerView={1}
          loop={true}
          speed={1000}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            640: {
              slidesPerView: 1.2,
              spaceBetween: 20,
              centeredSlides: false,
            },
            768: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
          }}
          className="!pb-6"
        >
          {testimonials.map((item, i) => (
            <SwiperSlide key={i} className="!h-auto flex">
              {/* Card Container */}
              <div
  className="w-full h-full min-h-[190px] p-5 sm:p-6 md:p-8 flex flex-col justify-between 
  bg-white/[0.04] backdrop-blur-md border border-white/15 rounded-2xl 
  hover:border-white/30 transition-all duration-300 text-left"
>
                <p className="text-sm sm:text-base leading-relaxed mb-6 text-gray-200 line-clamp-3">
                  “{item.text}”
                </p>

                <div className="border-t border-white/10 pt-4 mt-auto">
                  <h4 className="font-semibold text-white text-base sm:text-lg">
                    {item.name}
                  </h4>
                  <p className="text-xs text-gray-400 mt-0.5">Valued Client</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialSection;
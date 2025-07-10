import Image from "next/image";
import Slider from "react-slick";
import slides from "../data/sliderImages.json";

export default function Slideshow() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    autoplay: true,
    autoplaySpeed: 3500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <div className="w-screen relative overflow-hidden">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="relative w-screen h-[60vh] md:h-[75vh]">
            <Image
              src={`/images/slider/${slide.filename}`}
              alt={`Slide ${index + 1}`}
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <h2 className="text-white text-2xl md:text-4xl font-bold text-center px-4 drop-shadow-lg">
                {slide.caption}
              </h2>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

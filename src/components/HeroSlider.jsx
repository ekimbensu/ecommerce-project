import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";


const slides = [
    { id: 1, img: "/images/hero-1.png" },
    { id: 2, img: "/images/hero-1.png" },
];

export default function HeroSlider() {
    return (
        <section className="w-full">
            <Swiper
                modules={[Navigation, Pagination]} // hangi özellikler açık
                navigation                          // okları göster
                pagination={{ clickable: true }}    // alttaki göstergeye tıklanabilsin
                loop                                // son slayttan sonra başa dönsün
                className="w-full"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        {/* relative: içindeki yazıyı resmin ÜSTÜNE yerleştirmek için referans kutu */}
                        <div className="relative w-full h-[750px] md:h-[716px]">

                            {/* Resim: kutuyu tamamen kaplar, oranı bozulmadan kırpılır */}
                            <img
                                src={slide.img}
                                alt="New collection"
                                className="absolute inset-0 w-full h-full object-cover object-[center_25%]"
                            />

                            {/* Yazılar: resmin üstünde. Mobilde ortada ve alt alta, desktop'ta solda */}
                            <div className="relative flex flex-col items-center text-center gap-8 pt-40 px-10 text-white
                              md:items-start md:text-left md:pt-56 md:pl-48">
                                <h5 className="font-bold">SUMMER 2020</h5>
                                <h1 className="text-4xl md:text-6xl font-bold">NEW COLLECTION</h1>
                                <p className="text-xl max-w-[380px]">
                                    We know how large objects will act, but things on a small scale.
                                </p>
                                <button className="bg-[#2DC071] px-10 py-4 text-2xl font-bold rounded-[5px]">
                                    SHOP NOW
                                </button>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}
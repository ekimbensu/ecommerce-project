import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules"; // Oklar ve alt çubuklar
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination"; // Alt çubukların stili

// Slide verisi: görsel adresi public/images/slider.png dosyasını gösterir (başında / var, public yazılmaz)
const slides = [
    { id: 1, label: "SUMMER 2020", title: "Vita Classic Product", text: "We know how large objects will act, We know how are objects will act, We know", price: "$16.48", image: "/images/slider.png" },
    { id: 2, label: "SUMMER 2020", title: "Vita Classic Product", text: "We know how large objects will act, We know how are objects will act, We know", price: "$16.48", image: "/images/slider.png" },
];

function ProductSlider() {
    return (
        <section className="w-full">
            {/* [--swiper-...] satırları Swiper'ın ok/çubuk renk ve boyutunu Tailwind ile değiştirir, ayrı CSS yok */}
            <Swiper
                modules={[Navigation, Pagination]}
                navigation={true}
                pagination={{ clickable: true }}
                slidesPerView={1}
                className="[--swiper-navigation-color:#fff] [--swiper-pagination-color:#fff] [--swiper-pagination-bullet-inactive-color:#fff] [--swiper-pagination-bullet-width:35px] [--swiper-pagination-bullet-height:5px] [--swiper-pagination-bullet-border-radius:0]"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        {/* Desktop'ta 709px yüksek yeşil zemin */}
                        <div className="bg-[#23856D] text-white md:h-[709px]">
                            {/* İçerik kutusu: mobilde alt alta, md ve üstünde yan yana, en fazla 1036px */}
                            <div className="w-full max-w-[1036px] mx-auto h-full flex flex-col md:flex-row items-center justify-between gap-8 px-8 pt-16 md:pt-0">
                                {/* Metin sütunu */}
                                <div className="flex flex-col items-center md:items-start gap-[30px] text-center md:text-left md:w-[509px]">
                                    <h4 className="font-montserrat font-normal text-xl leading-[30px] tracking-[0.2px]">{slide.label}</h4>
                                    <h1 className="font-montserrat font-bold text-4xl md:text-[58px] md:leading-[80px] tracking-[0.2px]">{slide.title}</h1>
                                    <p className="font-montserrat text-sm leading-5 tracking-[0.2px] md:w-[341px]">{slide.text}</p>
                                    {/* Fiyat ve buton yan yana */}
                                    <div className="flex items-center gap-6">
                                        <h3 className="font-montserrat font-bold text-2xl leading-8 tracking-[0.1px]">{slide.price}</h3>
                                        <button className="bg-[#2DC071] rounded-[5px] px-10 py-[15px] font-montserrat font-bold text-sm leading-[22px] tracking-[0.2px]">
                                            ADD TO CART
                                        </button>
                                    </div>
                                </div>
                                {/* Görsel: md'de slide'ın altına yaslanır (self-end) */}
                                <img src={slide.image} alt={slide.title} className="w-64 md:w-[443px] md:h-[685px] object-contain md:self-end" />
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
}

export default ProductSlider;
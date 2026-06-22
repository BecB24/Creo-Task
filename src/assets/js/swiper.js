import Swiper from 'swiper';
import 'swiper/swiper.css';
import { Navigation } from 'swiper/modules';

const initProjects = () => {
    new Swiper('[data-swiper-projects]', {
        modules: [Navigation],
        loop: true,
        navigation: {
            nextEl: '.slider-actions__next',
            prevEl: '.slider-actions__prev',
        },
        slidesPerView: 1.5,
        spaceBetween: 40,
        breakpoints: {
            1200: {
                slidesPerView: 4.5,
                spaceBetween: 40
            },
            991: {
                slidesPerView: 3.5,
                spaceBetween: 40
            },
            610: {
                slidesPerView: 2.5,
                spaceBetween: 40
            }
        }
    });
}

export const init = () => {
    initProjects();
}
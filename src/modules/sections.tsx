import { useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { card } from '../components/card.ts';
import $aboutIcon_1 from '../assets/img/vector/rewerad.svg';
import $aboutIcon_2 from '../assets/img/vector/time.svg';
import $aboutIcon_3 from '../assets/img/vector/price.svg';
import $crossBg_1 from '../assets/img/background/big-cross-2.png';

gsap.registerPlugin(ScrollTrigger)

export const Intro = function() {
    useGSAP(() => {
        gsap.from('.intro__title', {
            scrollTrigger: {
                trigger: '.intro__title',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: 'power2.out',
        });
        gsap.from('.intro__desc', {
            scrollTrigger: {
                trigger: '.intro__desc',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.2,
            ease: 'power2.out',
        });
        gsap.from('.intro__btn', {
            scrollTrigger: {
                trigger: '.intro__btn',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 20,
            duration: 1,
            delay: 0.4,
            ease: 'power2.out',
        });
    });
    
    return(
        <section id="home">
            <div className="max-w-7xl px-4 m-auto">
                <div className="py-60 flex flex-col md:flex-row justify-between items-center">
                    <div className="w-full md:w-2xl text-center md:text-left">
                        <h1 className="intro__title text-4xl md:text-5xl lg:text-7xl font-bold leading-tight md:leading-20">Comfort awaits <abbr className="text-[#7B29DD]">everyday</abbr></h1>
                        <p className="intro__desc py-8 text-lg md:text-xl lg:text-2xl leading-8 md:leading-10">Production and sale of the best shoe of various types for tour travel lovers. Feel the tightness and comfort of these items.</p>
                        <a className="intro__btn w-44 h-12 bg-amber-500 flex items-center justify-center font-bold mx-auto md:mx-0" href="#">Open Catalog</a>
                    </div>
                    <div className="intro__hero mt-10 hidden md:mt-0 sm:block"></div>
                </div>
            </div>
        </section>
    )
}

export const About = function() {
    const items = [
        {id: 1, name: 'Best Quality Shoes', desc: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s', img: $aboutIcon_1},
        {id: 2, name: 'Long Lasting Shoes', desc: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s', img: $aboutIcon_2},
        {id: 3, name: 'Best Price Range', desc: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s', img: $aboutIcon_3},
    ]

    useGSAP(() => {
        gsap.from('.about__title', {
            scrollTrigger: {
                trigger: '.about__title',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: 'power2.out',
        });
        gsap.from('.about__item', {
            scrollTrigger: {
                trigger: '.about__item',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 30,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power2.out',
        });
    });

    return(
        <section className='' id='about_us'>
            <div className="max-w-7xl px-4 m-auto">
                <h2 className="about__title text-3xl md:text-4xl lg:text-5xl font-bold w-full md:w-96 text-center md:text-left mx-auto md:mx-0">Know about best <abbr className="text-[#7B29DD]">feature in shoes.</abbr></h2>
                <div className="flex flex-col md:flex-row justify-between gap-10 mt-10">
                    <div className="items-center justify-between">
                        <div>
                            {items.map(itemsCard => (
                                <div key={itemsCard.id} className="about__item flex flex-col md:flex-row py-7 items-center gap-5 text-center md:text-left">
                                    <div className="w-20 h-20 bg-[#FDC400] flex items-center justify-center flex-shrink-0">
                                        <img src={itemsCard.img} alt=""/>
                                    </div>
                                    <div className='w-full md:w-100'>
                                        <h4 className="py-5 text-xl md:text-2xl font-bold text-[#1E1E1E]">{itemsCard.name}</h4>
                                        <p className="leading-6 md:leading-8 text-[#1E1E1E]">{itemsCard.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='hero__about hidden sm:block' style={{paddingTop: '440px'}}></div>
                </div>
            </div>
        </section>
    )
}

export const Product = function() {
    useGSAP(() => {
        gsap.from('.product__title', {
            scrollTrigger: {
                trigger: '.product__title',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: 'power2.out',
        });
        gsap.from('.product__desc', {
            scrollTrigger: {
                trigger: '.product__desc',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.2,
            ease: 'power2.out',
        });
        gsap.from('.product__card', {
            scrollTrigger: {
                trigger: '.product__card',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 40,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power2.out',
        });
    });

    return(
        <section id='products'>
            <div className='max-w-7xl px-4 m-auto'>
                <div className='py-36'>
                    <div className='text-center'>
                        <h2 className='product__title text-3xl md:text-4xl lg:text-5xl font-bold py-8'>A <abbr className='text-[#7B29DD]'>top-selling</abbr> product</h2>
                        <p className='product__desc w-full md:w-200 m-auto leading-6 text-[#1E1E1E]'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,</p>
                    </div>
                    <div className='flex flex-col md:flex-row items-center justify-center md:justify-between text-center mt-40 gap-8 md:gap-0'>
                        {card.map(cardsCatalog => (
                            <a href={cardsCatalog.href} key={cardsCatalog.id} className='product__card w-full md:w-2xs h-64 md:h-52 md:m-auto duration-100 hover:scale-105 transition-transform my-4 md:my-2 flex items-center justify-center' style={{background: cardsCatalog.color}}>
                                <div className='w-full h-full flex flex-col items-center justify-center py-4'>
                                    <img src={cardsCatalog.IMG} alt='' className='mx-auto' style={{marginTop: '-120px'}}/>
                                    <h4 className='text-xl md:text-2xl text-[#1E1E1E] py-2 mt-2.5'>{cardsCatalog.name}</h4>
                                    <p className='font-bold text-[#1E1E1E]'>{cardsCatalog.price}</p>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export const Testimonal = function() {
    useGSAP(() => {
        gsap.from('.testimonal__img', {
            scrollTrigger: {
                trigger: '.testimonal__img',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            x: -50,
            duration: 1,
            ease: 'power2.out',
        });
        gsap.from('.testimonal__text', {
            scrollTrigger: {
                trigger: '.testimonal__text',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            x: 50,
            duration: 1,
            delay: 0.2,
            ease: 'power2.out',
        });
    });

    return(
        <section className='testimonal' id='testimonal'>
            <div className='max-w-7xl px-4 m-auto'>
                <div className='py-36 mt-30 flex flex-col md:flex-row items-center gap-5'>
                    <img src={$crossBg_1} alt='bg' className='testimonal__img mb-10 md:mb-0' style={{marginTop: '-300px'}}/>
                    <div className='w-full md:w-145 testimonal__text text-center md:text-left'>
                        <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold text-amber-50 pb-10 leading-tight md:max-w-xl m-auto md:m-0'>We provide high quality footwear</h2>
                        <p className='text-amber-50 leading-6 md:leading-7 max-w-2xl mx-auto md:mx-0'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export const Blog = function() {
    useGSAP(() => {
        gsap.from('.blog__title', {
            scrollTrigger: {
                trigger: '.blog__title',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: 'power2.out',
        });
        gsap.from('.blog__desc', {
            scrollTrigger: {
                trigger: '.blog__desc',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.2,
            ease: 'power2.out',
        });
        gsap.from('.blog__img', {
            scrollTrigger: {
                trigger: '.blog__img',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            scale: 0.8,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power2.out',
        });
    });

    return(
        <section id='blog'>
            <div className='max-w-7xl px-4 m-auto'>
                <div className='py-36'>
                    <div className='w-full md:w-200 text-center m-auto'>
                        <h2 className='blog__title text-3xl md:text-4xl lg:text-5xl font-bold p-10 text-[#1E1E1E]'>Our <abbr className='text-[#7B29DD]'>favorite</abbr> collections</h2>
                        <p className='blog__desc text-[#1E1E1E] font-normal'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,</p>
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-20 px-2 md:px-0'>
                        <div className='blog__img hero__img__blog__1 m-0 mx-auto' style={{maxWidth: '320px', width: '100%', height: 'auto'}}></div>
                        <div className='blog__img hero__img__blog__2 m-0 md:m-4 mx-auto' style={{maxWidth: '320px', width: '100%', height: 'auto'}}></div>
                        <div className='blog__img hero__img__blog__3 m-0 md:m-4 mx-auto' style={{maxWidth: '320px', width: '100%', height: 'auto'}}></div>
                        <div className='blog__img hero__img__blog__4 m-0 md:m-4 mx-auto' style={{maxWidth: '320px', width: '100%', height: 'auto'}}></div>
                        <div className='blog__img hero__img__blog__5 m-0 md:m-4 mx-auto' style={{maxWidth: '320px', width: '100%', height: 'auto'}}></div>
                        <div className='blog__img hero__img__blog__6 m-0 md:m-4 mx-auto' style={{maxWidth: '320px', width: '100%', height: 'auto'}}></div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export const Rewiew = function() {
    const reviews = [
        { id: 1, name: 'Scarlett Thomas', city: 'Singapore', text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.', avatarClass: 'review-avatar-1' },
        { id: 2, name: 'Jonas Smith', city: 'London', text: 'orem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.', avatarClass: 'review-avatar-2' },
        { id: 3, name: 'Anna Brown', city: 'Berlin', text: 'orem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.', avatarClass: 'review-avatar-3' },
        { id: 4, name: 'Maria Davis', city: 'New York', text: 'orem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.', avatarClass: 'review-avatar-4' },
        { id: 5, name: 'Maria Davis', city: 'New York', text: 'orem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.', avatarClass: 'review-avatar-4' },
        { id: 6, name: 'Maria Davis', city: 'New York', text: 'orem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting.', avatarClass: 'review-avatar-4' },
    ];

    const [activeReviewId, setActiveReviewId] = useState<number | null>(null);

    useGSAP(() => {
        gsap.from('.review__title', {
            scrollTrigger: {
                trigger: '.review__title',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: 'power2.out',
        });
        gsap.from('.review__desc', {
            scrollTrigger: {
                trigger: '.review__desc',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 30,
            duration: 1,
            delay: 0.2,
            ease: 'power2.out',
        });
        gsap.from('.review-avatar', {
            scrollTrigger: {
                trigger: '.review__avatars',
                start: 'top 80%',
                toggleActions: 'play none none none',
            },
            opacity: 0,
            y: 20,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power2.out',
        });
    });

    const activeReview = reviews.find(r => r.id === activeReviewId);

    return (
        <section id='reviews'>
            <div className='max-w-7xl px-4 m-auto'>
                <div className='p-20'>
                    <div className='w-full md:w-200 text-center m-auto'>
                        <h2 className='review__title text-3xl md:text-4xl lg:text-5xl font-bold p-10 text-[#1E1E1E]'>What <abbr className='text-[#7B29DD]'>our customer</abbr> says</h2>
                        <p className='review__desc text-[#1E1E1E] font-normal'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s,</p>
                    </div>

                    <div className='review__avatars flex justify-center gap-4 md:gap-6 mt-10'>
                        {reviews.map(item => (
                            <button
                                key={item.id}
                                type='button'
                                className={`review-avatar ${item.avatarClass} w-16 h-16 rounded-full border-4 border-black shadow-lg ${activeReviewId === item.id ? 'ring-2 ring-[#7B29DD]' : 'hover:ring-2 hover:ring-[#7B29DD]/70'}`}
                                onClick={() => setActiveReviewId(item.id)}
                                aria-label={`Open review by ${item.name}`}
                            />
                        ))}
                    </div>

                    {activeReview && (
                        <div className='review__panel relative bg-[#ffe100] mt-8 p-6 md:p-8 rounded-2xl shadow-xl w-full max-w-3xl mx-auto'>
                            <button
                                className='absolute top-4 right-4 text-2xl font-bold text-[#333] hover:text-[#7B29DD]'
                                type='button'
                                onClick={() => setActiveReviewId(null)}
                                aria-label='Close review'
                            >
                                x
                            </button>
                            <div className='text-4xl text-[#222] mb-4'>“</div>
                            <p className='text-[#1E1E1E] leading-8 mb-6'>{activeReview.text}</p>
                            <div className='text-xl font-bold'>{activeReview.name}</div>
                            <div className='text-sm text-[#777]'>{activeReview.city}</div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

export const Contact = function() {
    return(
        <section className='contact hidden' id='contact_us'>
            <div className='max-w-7xl px-4 m-auto'>
                <div className='p-20 flex flex-col md:flex-row items-center gap-10'> 
                    <div className='text-center md:text-left m-auto md:m-0'>
                        <h2 className='review__title text-4xl md:text-5xl font-bold p-10 text-amber-50'>Let us send you offering</h2>
                        <div className='flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3'>
                            <input placeholder='Input your emaill address in here...' type='email' className='w-full sm:w-160 h-18 p-5 text-[#1E1E1E] font-normal border-none bg-amber-50 rounded-lg' />
                            <button className='w-full sm:w-20 h-14 sm:h-18 bg-amber-500 text-white text-2xl font-bold rounded-lg border-none cursor-pointer'>Subscribe</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
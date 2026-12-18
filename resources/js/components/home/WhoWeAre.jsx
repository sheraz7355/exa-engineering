import { Link } from '@inertiajs/react';
import useContent from '../../lib/useContent';
import useScrollAnimation from '../../lib/useScrollAnimation';

export default function WhoWeAre() {
    const copy = useContent('about');
    const [sectionRef, isVisible] = useScrollAnimation();

    return (
        <section className="bg-[#ffffff] px-5 sm:px-8 lg:mx-12.5 lg:px-0">
            <div className="max-w-[1340px] flex flex-col lg:flex-row gap-6 pt-10 pb-16 sm:pt-13.5 sm:pb-27">
                {/* Badge */}
                <div className="lg:min-w-[196.5px] text-dark-bg text-md flex basis-auto">
                    <span className="justify-start w-[129.5px] text-start relative block border-dark-bg border-1 rounded-2xl px-4 py-1.5 h-[38px] max-w-full font-normal">
                        Who We Are
                    </span>
                </div>

                {/* Main Content */}
                <div ref={sectionRef} className="flex flex-col gap-7.5 flex-1">
                    {/* Top */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="max-w-[850px] overflow-hidden">
                            <h2
                                className={`whitespace-pre-line text-[28px] sm:text-[36px] lg:text-[48px] leading-[1.05] font-bold text-dark-bg overflow-hidden ${isVisible ? 'slide-from-left' : 'slide-from-left-init'}`}
                            >
                                {copy.homeTitle}
                            </h2>

                            <p
                                className={`mt-6 sm:mt-10 mb-3 text-[16px] sm:text-[18px] tracking-tight leading-7 text-[#2b3645] ${isVisible ? 'animate-fade-in-up-delay-1' : 'animate-fade-in-up-init'}`}
                            >
                                {copy.homeText}
                            </p>
                        </div>

                        <div className="flex items-start sm:items-center lg:items-end">
                            <Link href="/about" className="bg-primary px-[31px] py-[10px] rounded-full text-white text-[16px] sm:text-[18px] font-semibold whitespace-nowrap hover:bg-primary-hover transition-colors">
                                Get to Know Us →
                            </Link>
                        </div>
                    </div>

                    {/* Bottom (Image + Cards Row) */}
                    <div className="flex flex-col lg:flex-row gap-6 lg:h-[369px]">
                        {/* Image Wrapper */}
                        <div className="flex-1">
                            <img decoding="async"
                                src={copy.homeImage}
                                alt="EXA engineers on site"
                                loading="lazy"
                                className="w-full h-[240px] sm:h-[300px] lg:h-[369px] object-cover object-center rounded-[25px]"
                            />
                        </div>

                        {/* Cards Wrapper */}
                        <div className="w-full lg:w-[271px] flex flex-col sm:flex-row lg:flex-col gap-4">
                            {/* Our Vision Card */}
                            <div className="flex-1 bg-dark-bg rounded-[25px] p-6 flex flex-col justify-center">
                                <h3 className="text-white text-[20px] sm:text-[24px] font-bold mb-2">
                                    {copy.visionTitle}
                                </h3>
                                <p className="text-white/90 text-sm leading-snug">
                                    {copy.visionText}
                                </p>
                            </div>

                            {/* Our Mission Card */}
                            <div className="flex-1 bg-primary rounded-[25px] p-6 flex flex-col justify-center">
                                <h3 className="text-white text-[20px] sm:text-[24px] font-bold mb-2">
                                    {copy.missionTitle}
                                </h3>
                                <p className="text-white font-md text-sm leading-snug">
                                    {copy.missionText}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

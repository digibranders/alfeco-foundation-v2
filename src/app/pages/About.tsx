import React from 'react';
import { motion } from 'motion/react';
import { FadeIn } from '../components/FadeIn';

import founderImage from '@/assets/founder.png';

export function About() {
    return (
        <div className="min-h-screen bg-[#EBF3F5] pt-12 pb-24 font-sans text-[#1A1A1A]">
            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* Page Header */}
                <FadeIn className="mb-16 text-center">
                    <h1 className="text-6xl md:text-8xl font-black text-[#1A1A1A] mb-6">
                        About <span className="text-[#48B2A9]">Us</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 font-medium max-w-3xl mx-auto">
                        Building a legacy of compassion, empowerment, and sustainable change.
                    </p>
                </FadeIn>

                {/* Section 1: About The Foundation */}
                <div className="bg-white rounded-[60px] p-8 md:p-16 mb-16 shadow-sm">
                    <FadeIn>
                        <h2 className="text-3xl md:text-5xl font-black text-[#1A1A1A] mb-8 leading-tight">
                            About The Alfeco Foundation
                        </h2>
                    </FadeIn>

                    <div className="space-y-6 text-lg text-gray-700 leading-relaxed max-w-4xl">
                        <FadeIn delay={0.1}>
                            <p>
                                In the heart of South Africa's pursuit of progress and hope, the Alfeco Foundation emerged, a beacon of compassion and determination, ignited by the vision of a remarkable businessman, Mr Sachin Ahuja. Our passion knows no bounds as we embark on transformative projects, spanning the diverse fabric of South African society.
                            </p>
                        </FadeIn>
                        <FadeIn delay={0.2}>
                            <p>
                                Our activities are focused on strengthening lives and fostering dreams in the following areas: Education and Development, Food Security, Women and Youth, Alfeco Aid, Conservation and Environment and social support for vulnerable populations including women and youth. Every initiative is a representation of our steadfast commitment to changing the world and igniting the flames of hope in people's hearts who have always aspired for a better tomorrow.
                            </p>
                        </FadeIn>
                        <FadeIn delay={0.3}>
                            <p>
                                But it is not just our projects it is the beating heart of our caring and compassionate staff that amplifies our vision and mission. They are the heartbeat that breathes life into our endeavors, infusing every project with a touch of love and understanding.
                            </p>
                        </FadeIn>
                        <FadeIn delay={0.4}>
                            <p>
                                We stand in awe and admiration of all our valiant men and women, working tirelessly to paint the canvas of change with vibrant hues of kindness. Their unwavering commitment embodies the spirit of resilience, crafting uniquely South African solutions for South African problems. To each soul who walks this path with us, we extend our deepest gratitude and heartfelt salute. Together, we weave a tapestry of hope and transformation, touching countless lives and inspiring a nation to rise above adversity.
                            </p>
                        </FadeIn>
                        <FadeIn delay={0.5} className="mt-8 pt-8 border-t border-gray-100">
                            <p className="text-2xl font-black text-[#C1272D]">
                                The Alfeco Foundation thrives on the belief that we can be the architects of a better future, hand in hand, heart to heart.
                            </p>
                        </FadeIn>
                    </div>
                </div>

                {/* Section 2: Founder's Story */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    {/* Left: Image */}
                    <div className="lg:col-span-5 sticky top-8">
                        <FadeIn>
                            <div className="rounded-[40px] overflow-hidden relative bg-[#EBF3F5] mb-6 aspect-[4/5]">
                                <img
                                    src={founderImage}
                                    alt="Mr. Sachin Ahuja"
                                    className="w-full h-adjust object-cover"
                                />
                                <div className="absolute top-0 bottom-0 -left-px -right-px bg-gradient-to-t from-black/60 to-transparent"></div>
                                <div className="absolute bottom-8 left-8 text-white">
                                    <h3 className="text-3xl font-black mb-1">Mr. Sachin Ahuja</h3>
                                    <p className="font-bold uppercase tracking-widest text-sm opacity-90 text-[#E8AB36]">Founder & Visionary</p>
                                </div>
                            </div>
                        </FadeIn>
                    </div>

                    {/* Right: Bio Content */}
                    <div className="lg:col-span-7 bg-white rounded-[60px] p-8 md:p-16 shadow-sm">
                        <FadeIn>
                            <h2 className="text-3xl md:text-5xl font-black text-[#1A1A1A] mb-8 leading-tight">
                                Our Founder
                            </h2>
                        </FadeIn>

                        <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                            <FadeIn delay={0.1}>
                                <p>
                                    Sachin Ahuja, born in a small town near Jaipur, Rajasthan, began his journey as a scrap metals trader, laying the groundwork for what would become the Alfeco Group. After earning a Bachelor of Commerce from the University of Delhi and a Master’s Degree in International Business from the Delhi School of Economics, he moved to Johannesburg, South Africa, where he established a conglomerate specializing in metals beneficiation in the steel, aluminum and copper sectors. Under his leadership, the group grew significantly, employing over 2,000 individuals and making Veer Steel the second-largest steel manufacturer in the country.
                                </p>
                            </FadeIn>
                            <FadeIn delay={0.2}>
                                <p>
                                    Mr. Ahuja’s vision transcended financial achievement he is committed to environmental stewardship. His green transition strategy aims for a 25% reduction in carbon emissions by 2030 and strives for Net Zero by 2050 through Veer Energy, a subsidiary focused on renewable energy and battery storage.
                                </p>
                            </FadeIn>
                            <FadeIn delay={0.3}>
                                <p>
                                    To further his impact, Mr. Ahuja founded the Alfeco Foundation, which addresses key issues such as education, food security, and women and youth empowerment. Through this initiative, he promotes sustainable development and community upliftment in South Africa.
                                </p>
                            </FadeIn>
                            <FadeIn delay={0.4} className="mt-8 p-8 bg-[#EBF3F5] rounded-[32px]">
                                <p className="font-medium text-[#1A1A1A] italic">
                                    "Mr. Ahuja’s trajectory from trader to entrepreneur and philanthropist exemplifies the transformative power of ambition and innovation. The Alfeco Foundation stands as a testament to his commitment to social and environmental responsibility, proving that true success is measured by the positive impact one has on society."
                                </p>
                            </FadeIn>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
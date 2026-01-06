import React from 'react'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    useGSAP(() => {
        gsap.from("#about .badge", {
            scrollTrigger: {
                trigger: "#about",
                start: "top 80%",
            },
            opacity: 0,
            y: 20,
            duration: 1,
        });

        gsap.from("#about h2", {
            scrollTrigger: {
                trigger: "#about h2",
                start: "top 85%",
            },
            opacity: 0,
            y: 50,
            duration: 1.2,
            ease: "power2.out",
        });

        gsap.from("#about .sub-content p", {
            scrollTrigger: {
                trigger: "#about .sub-content",
                start: "top 85%",
            },
            opacity: 0,
            y: 30,
            duration: 1.2,
            ease: "power2.out",
            delay: 0.2,
        });

        gsap.from("#about .top-grid div", {
            scrollTrigger: {
                trigger: ".top-grid",
                start: "top 85%",
            },
            opacity: 0,
            y: 50,
            stagger: 0.2,
            duration: 1,
            ease: "power2.out",
        });

        gsap.from("#about .bottom-grid div", {
            scrollTrigger: {
                trigger: ".bottom-grid",
                start: "top 85%",
            },
            opacity: 0,
            y: 50,
            stagger: 0.2,
            duration: 1,
            ease: "power2.out",
        });
    }, []);

    return (
        <section id="about">
            <span className="badge">About Us</span>

            <div className="content mb-20">
                <h2 className="lg:col-span-8">Crafting Moments, One Sip at a Time</h2>
                <div className="sub-content">
                    <p className="opacity-80">
                        From the heart of the city to your glass, we bring you the finest
                        blends of flavor and tradition. Our cocktails are more than just
                        drinks; they are experiences crafted with passion, precision, and
                        a touch of magic.
                    </p>
                    <div>
                        <p className="text-yellow font-medium">Experience the Art of Mixology</p>
                        <span>10+ Years</span>
                    </div>
                </div>
            </div>

            <div className="top-grid">
                <div className="md:col-span-6 col-span-12">
                    <img src="/images/abt1.png" alt="about 1" />
                </div>
                <div className="md:col-span-6 col-span-12">
                    <img src="/images/abt2.png" alt="about 2" />
                </div>
            </div>

            <div className="bottom-grid mt-5">
                <div className="md:col-span-4">
                    <img src="/images/abt3.png" alt="about 3" />
                </div>
                <div className="md:col-span-4">
                    <img src="/images/abt4.png" alt="about 4" />
                </div>
                <div className="md:col-span-4">
                    <img src="/images/abt5.png" alt="about 5" />
                </div>
            </div>
        </section>
    )
}

export default About
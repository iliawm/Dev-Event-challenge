"use client"
import Image from "next/image";
import posthog from "posthog-js";

const Explorebtn = () => {
    const handleExploreClick = () => {
        posthog.capture('explore_events_clicked', {
            button_id: 'explore-btn',
            target_section: '#events',
        });
    };

    return (
        <button type={"button"} id="explore-btn" className={"mt-7 mx-auto"} onClick={handleExploreClick}>
            <a href="#events">
                Explore Events
            <Image width={24} src={"/icons/arrow-down.svg"} alt={"arrow-down"} height={24} className={""}/>
            </a>
        </button>
    )
}
export default Explorebtn

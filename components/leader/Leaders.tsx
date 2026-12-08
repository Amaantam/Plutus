
'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface Leader {
    title: string;
    role: string;
    desc: string;
    imageUrl: string;
    imageAlt: string;
}

interface LeadersProps {
    preTitle: string;
    title: string;
    directors: Leader[];
    mentors: Leader[];
    partners: Leader[];
}

export default function Leaders({
    preTitle,
    title,
    directors,
    mentors,
    partners,
}: LeadersProps) {
    const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
    const [isExpanded, setIsExpanded] = useState(false);
    const [showReadMore, setShowReadMore] = useState(false);

    const descRef = useRef<HTMLDivElement>(null);

    // Open modal
    const openModal = (leader: Leader) => {
        setSelectedLeader(leader);
        setIsExpanded(false);
    };

    // Close modal
    const closeModal = () => {
        setSelectedLeader(null);
        setIsExpanded(false);
    };

    // Body scroll lock and Escape key
    useEffect(() => {
        if (!selectedLeader) return;

        document.body.classList.add('no-scroll');

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                closeModal();
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.classList.remove('no-scroll');
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedLeader]);

    // Check whether description needs Read More
    useEffect(() => {
        if (!selectedLeader || !descRef.current) {
            setShowReadMore(false);
            return;
        }

        const desc = descRef.current;

        setShowReadMore(
            desc.scrollHeight > desc.clientHeight + 2
        );
    }, [selectedLeader]);

    // Leader cards
    const renderLeaders = (items: Leader[], className: string) => (
        <ul className={`leaders-blogs ${className}`}>
            {items.map((mentor, index) => (
                <li
                    className="blog-items"
                    key={`${className}-${index}`}
                    data-aos-offset="100"
                    data-aos="fade-up"
                    data-aos-duration="600"
                    data-aos-delay={(index % 4) * 100}
                    onClick={() => openModal(mentor)}
                >
                    {mentor.imageUrl && (
                        <div className="img-wrap">
                            <Image
                                src={mentor.imageUrl}
                                alt={mentor.imageAlt}
                                width={500}
                                height={500}
                            />
                        </div>
                    )}

                    <div className="mentor-data">
                        <div className="wrap">
                            <h3 className="title">{mentor.title}</h3>

                            {mentor.role && (
                                <p className="desc">{mentor.role}</p>
                            )}
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    );

    return (
        <>
            {/* Leaders Section */}
            <section>
                <div className="bs-section typ-leaders">
                    <div className="cm-container">
                        <div className="sec-wrap">
                            <div className="sec-head">
                                <p
                                    className="pre-title"
                                    data-aos-offset="100"
                                    data-aos="fade-up"
                                    data-aos-duration="600"
                                    data-aos-delay="100"
                                >
                                    {preTitle}
                                </p>

                                <h2
                                    className="sec-title"
                                    data-aos-offset="100"
                                    data-aos="fade-up"
                                    data-aos-duration="600"
                                    data-aos-delay="200"
                                >
                                    {title}
                                </h2>
                            </div>

                            <div className="sec-cont">
                                {renderLeaders(directors, 'typ-partners')}
                                {renderLeaders(mentors, 'typ-directors')}
                                {renderLeaders(partners, 'typ-investments')}
                            </div>
                        </div>
                    </div>

                    <span className="big-circle"></span>
                    <span className="small-circle"></span>
                </div>
            </section>

            {/* Mentor Modal */}
            <div
                id="mentorModal"
                className={`bs-modal mentor-modal ${selectedLeader ? 'active' : ''}`}
                aria-hidden={!selectedLeader}
            >
                <div
                    className="modal-overlay"
                    onClick={closeModal}
                />

                <div className="modal-content">
                    <button
                        type="button"
                        className="close-icon close-model"
                        onClick={closeModal}
                        aria-label="Close modal"
                    >
                        &times;
                    </button>

                    {selectedLeader && (
                        <div className="mentor-modal-inner">
                            <div className="mentor-img">
                                {selectedLeader.imageUrl && (
                                    <Image
                                        src={selectedLeader.imageUrl}
                                        alt={selectedLeader.imageAlt}
                                        width={600}
                                        height={700}
                                    />
                                )}
                            </div>

                            <div className="mentor-info">
                                <div className="mentor-name-desc">
                                    <h3 className="mentor-name">
                                        {selectedLeader.title}
                                    </h3>

                                    <p className="mentor-role">
                                        {selectedLeader.role}
                                    </p>
                                </div>

                                <div
                                    ref={descRef}
                                    className={`mentor-desc ${isExpanded ? 'expanded' : ''}`}
                                >
                                    {selectedLeader.desc}
                                </div>

                                {showReadMore && !isExpanded && (
                                    <button
                                        type="button"
                                        className="btn load-more-desc"
                                        onClick={() => setIsExpanded(true)}
                                    >
                                        Read More &gt;
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

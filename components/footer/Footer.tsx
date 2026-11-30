import Image from 'next/image'
import React from 'react'



export default function Footer() {
    return (
        <footer>
            <div className="bs-footer">
                <div className="ft-top-cont">
                    <div className="cm-container">
                        <div className="details-wrap">
                            <div className="logo-wrap" data-aos-offset="10" data-aos="fade-in" data-aos-duration="600" data-aos-delay="50">
                                <a href={"/"}>
                                    <Image src={"/headerLogo.webp"} alt="footer-img" width={500} height={500} />
                                </a>
                            </div>
                            <div className="details-content">
                                <h3 className="title" data-aos-offset="10" data-aos="fade-up" data-aos-duration="600" data-aos-delay="100">Plutus Wealth Management LLP</h3>
                                <p className="desc" data-aos-offset="10" data-aos="fade-up" data-aos-duration="600" data-aos-delay="150">We are member of Metropolitan Stock Exchange of India (MSE)</p>
                                <a href={"/"} className="btn btn-solid" data-aos-offset="10" data-aos="fade-in" data-aos-duration="600" data-aos-delay="200">Contact Us</a>
                            </div>
                        </div>
                        <div className="nav-contact-wrap">
                            <div className="ft-nav">
                                <ul className="nav-list">
                                    <li className="nav-item" data-aos-offset="10" data-aos="fade-up" data-aos-duration="600" data-aos-delay="<?php echo $index * 100?>">
                                        <a href="javascript:void(0)" className="nav-links">
                                            About
                                        </a>
                                    </li>
                                    <li className="nav-item" data-aos-offset="10" data-aos="fade-up" data-aos-duration="600" data-aos-delay="<?php echo $index * 100?>">
                                        <a href="javascript:void(0)" className="nav-links">
                                            Investment
                                        </a>
                                    </li>
                                    <li className="nav-item" data-aos-offset="10" data-aos="fade-up" data-aos-duration="600" data-aos-delay="<?php echo $index * 100?>">
                                        <a href="javascript:void(0)" className="nav-links">
                                            portfolio
                                        </a>
                                    </li>
                                    <li className="nav-item" data-aos-offset="10" data-aos="fade-up" data-aos-duration="600" data-aos-delay="<?php echo $index * 100?>">
                                        <a href="javascript:void(0)" className="nav-links">
                                            Media
                                        </a>
                                    </li>
                                    <li className="nav-item" data-aos-offset="10" data-aos="fade-up" data-aos-duration="600" data-aos-delay="<?php echo $index * 100?>">
                                        <a href="javascript:void(0)" className="nav-links">
                                            Career
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div className="ft-contact">
                                <div className="detail" data-aos-offset="10" data-aos="fade-up" data-aos-duration="600" data-aos-delay="150">
                                    <span className="icon support"></span>
                                    <a href="tel:<?php echo esc_attr($phone_tel); ?>" className="bold">
                                        +91-79-48948880
                                    </a>
                                </div>
                                <div className="detail" data-aos-offset="10" data-aos="fade-up" data-aos-duration="600" data-aos-delay="200">
                                    <span className="icon email"></span>
                                    <a href="mailto:prudentialcareforyou@phi.com" className="bold">
                                        tes@gmail.com
                                    </a>
                                </div>

                                <div className="detail" data-aos-offset="10" data-aos="fade-up" data-aos-duration="600" data-aos-delay="250">
                                    <span className="icon registration"></span>
                                    <div>
                                        <div className="small-text">
                                            MSE Member ID: <b> 16220 </b> <br />
                                            SEBI Registration No:<b> INZ000303957</b>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="ft-bottom-cont">
                    <div className="cm-container">
                        <div className="copyright-text" data-aos-offset="10" data-aos="fade-up" data-aos-duration="600" data-aos-delay="150">Copyright © 2022. Plutus Wealth. All Rights Reserved.</div>
                        <ul className="ft-sub-nav">
                            <li className="sub-items" data-aos-offset="10" data-aos="fade-up" data-aos-duration="600" data-aos-delay="<?php echo $index * 100?>">
                                <a href="javascript:void(0)">
                                    Terms & Conditions
                                </a>
                            </li>
                            <li className="sub-items" data-aos-offset="10" data-aos="fade-up" data-aos-duration="600" data-aos-delay="<?php echo $index * 100?>">
                                <a href="javascript:void(0)">
                                    Investor Protection
                                </a>
                            </li>
                            <li className="sub-items" data-aos-offset="10" data-aos="fade-up" data-aos-duration="600" data-aos-delay="<?php echo $index * 100?>">
                                <a href="javascript:void(0)">
                                    Smart ODR Portal
                                </a>
                            </li>
                            <li className="sub-items" data-aos-offset="10" data-aos="fade-up" data-aos-duration="600" data-aos-delay="<?php echo $index * 100?>">
                                <a href="javascript:void(0)">
                                    Investor Charter
                                </a>
                            </li>
                            <li className="sub-items" data-aos-offset="10" data-aos="fade-up" data-aos-duration="600" data-aos-delay="<?php echo $index * 100?>">
                                <a href="javascript:void(0)">
                                    Investor Knowledge
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    )
}

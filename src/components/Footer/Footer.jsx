import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTwitter, faLinkedin, faFacebook } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
const Footer = () => {
    return (
        <footer className="bg-black text-gray-400 py-12 px-6">
            <div className="max-w-6xl mx-auto">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">

                    <div className="lg:col-span-1">
                        <h3 className="text-white text-xl font-semibold mb-4">CS — Ticket System</h3>
                        <p className="text-sm leading-relaxed">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem
                            Ipsum has been the industry's standard dummy text ever since the 1500s, when an
                            unknown printer took a galley of type and scrambled it to make a type specimen book.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-medium mb-4">Company</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href="#">
                                    About Us</a>
                            </li>
                            <li>
                                <a href="#">
                                    Our Mission
                                </a>
                            </li>
                            <li>
                                <a href="#" >
                                    Contact Sales
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-medium mb-4">Services</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href="#" >
                                    Products & Services
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    Customer Stories
                                </a>
                            </li>
                            <li>
                                <a href="#" >
                                    Download Apps
                                </a>
                            </li>
                        </ul>
                    </div>


                    <div>
                        <h4 className="text-white font-medium mb-4">Information</h4>
                        <ul className="space-y-3">
                            <li>
                                <a href="#" >
                                    Privacy Policy
                                </a>
                            </li>
                            <li>
                                <a href="#" >
                                    Terms & Conditions
                                </a>
                            </li>
                            <li>
                                <a href="#" >
                                    Join Us
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-medium mb-4">Social Links</h4>
                        <ul className="space-y-3">
                            <li className="flex items-center">
                                <FontAwesomeIcon icon={faTwitter} className="mr-2" />
                                <a href="#">@CS — Ticket System</a>
                            </li>
                            <li className="flex items-center">
                                <FontAwesomeIcon icon={faLinkedin} className="mr-2" />
                                <a href="#">@CS — Ticket System</a>
                            </li>
                            <li className="flex items-center">
                                <FontAwesomeIcon icon={faFacebook} className="mr-2 " />
                                <a href="#">@CS — Ticket System</a>
                            </li>
                            <li className="flex items-center">
                                <FontAwesomeIcon icon={faEnvelope} className="mr-2 " />
                                <a href="mailto:support@cst.com">support@cst.com</a>
                            </li>
                        </ul>

                    </div>
                </div>


                <div className="border-t border-gray-800 pt-6">
                    <div className="text-center text-sm">
                        © 2025 CS — Ticket System. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
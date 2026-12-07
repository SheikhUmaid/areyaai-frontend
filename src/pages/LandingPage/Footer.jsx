import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="w-full bg-white pt-24 pb-12 px-4 md:px-8 border-t border-stone-200/50">
            <div className="max-w-[1140px] mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16">
                    
                    {/* Col 1: Logo & Socials */}
                    <div className="lg:col-span-3 space-y-6">
                        <h2 className="text-[28px] font-bold text-[#141036] tracking-tight">Logo</h2>
                        <p className="text-[#7A8293] text-[15px] leading-relaxed max-w-[250px]">
                            Lorem ipsum dolor sit amet consectetur adipiscing elit aliquam
                        </p>
                        <div className="flex items-center gap-5 text-[#4F46E5] pt-1">
                            <a href="#" className="hover:opacity-80 transition-opacity"><FaFacebook size={20} /></a>
                            <a href="#" className="hover:opacity-80 transition-opacity"><FaTwitter size={20} /></a>
                            <a href="#" className="hover:opacity-80 transition-opacity"><FaInstagram size={20} /></a>
                            <a href="#" className="hover:opacity-80 transition-opacity"><FaLinkedin size={20} /></a>
                            <a href="#" className="hover:opacity-80 transition-opacity"><FaYoutube size={22} /></a>
                        </div>
                    </div>

                    {/* Col 2: Product */}
                    <div className="lg:col-span-2 space-y-6">
                        <h4 className="text-[16px] font-bold text-[#141036]">Product</h4>
                        <ul className="space-y-4 text-[#7A8293] text-[14px] font-medium">
                            <li><a href="#features" className="hover:text-[#4F46E5] transition-colors">Features</a></li>
                            <li><a href="#pricing" className="hover:text-[#4F46E5] transition-colors">Pricing</a></li>
                            <li><a href="#casestudies" className="hover:text-[#4F46E5] transition-colors">Case studies</a></li>
                            <li><a href="#reviews" className="hover:text-[#4F46E5] transition-colors">Reviews</a></li>
                            <li><a href="#updates" className="hover:text-[#4F46E5] transition-colors">Updates</a></li>
                        </ul>
                    </div>

                    {/* Col 3: Company */}
                    <div className="lg:col-span-2 space-y-6">
                        <h4 className="text-[16px] font-bold text-[#141036]">Company</h4>
                        <ul className="space-y-4 text-[#7A8293] text-[14px] font-medium">
                            <li><a href="#about" className="hover:text-[#4F46E5] transition-colors">About</a></li>
                            <li><a href="#contact" className="hover:text-[#4F46E5] transition-colors">Contact us</a></li>
                            <li><a href="#careers" className="hover:text-[#4F46E5] transition-colors">Careers</a></li>
                            <li><a href="#culture" className="hover:text-[#4F46E5] transition-colors">Culture</a></li>
                            <li><a href="#blog" className="hover:text-[#4F46E5] transition-colors">Blog</a></li>
                        </ul>
                    </div>

                    {/* Col 4: Support */}
                    <div className="lg:col-span-2 space-y-6">
                        <h4 className="text-[16px] font-bold text-[#141036]">Support</h4>
                        <ul className="space-y-4 text-[#7A8293] text-[14px] font-medium">
                            <li><a href="#gettingstarted" className="hover:text-[#4F46E5] transition-colors">Getting started</a></li>
                            <li><a href="#helpcenter" className="hover:text-[#4F46E5] transition-colors">Help center</a></li>
                            <li><a href="#serverstatus" className="hover:text-[#4F46E5] transition-colors">Server status</a></li>
                            <li><a href="#reportbug" className="hover:text-[#4F46E5] transition-colors">Report a bug</a></li>
                            <li><a href="#chatsupport" className="hover:text-[#4F46E5] transition-colors">Chat support</a></li>
                        </ul>
                    </div>

                    {/* Col 5: Contacts us */}
                    <div className="lg:col-span-3 space-y-6">
                        <h4 className="text-[16px] font-bold text-[#141036]">Contacts us</h4>
                        <ul className="space-y-4 text-[#7A8293] text-[14px] font-medium">
                            <li>
                                <a href="mailto:contact@company.com" className="flex items-center gap-3 hover:text-[#4F46E5] transition-colors">
                                    <Mail size={16} />
                                    <span>contact@company.com</span>
                                </a>
                            </li>
                            <li>
                                <a href="tel:4146875892" className="flex items-center gap-3 hover:text-[#4F46E5] transition-colors">
                                    <Phone size={16} />
                                    <span>(414) 687 - 5892</span>
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin size={16} className="shrink-0 mt-0.5" />
                                <span className="leading-relaxed">794 Mcallister St<br/>San Francisco, 94102</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Copyright & Legal */}
                <div className="pt-8 border-t border-stone-200/80 flex flex-col md:flex-row justify-between items-center gap-4 text-[#7A8293] text-[13px] font-medium">
                    <p>Copyright © 2022 BRIX Templates</p>
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                        <span>All Rights Reserved |</span>
                        <a href="#terms" className="text-[#4F46E5] hover:underline transition-all">Terms and Conditions</a>
                        <span className="hidden sm:inline">|</span>
                        <a href="#privacy" className="text-[#4F46E5] hover:underline transition-all">Privacy Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

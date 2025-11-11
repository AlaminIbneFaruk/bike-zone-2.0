import React from 'react';
import SectionTitle from './SectionTitle';
import { FcFaq } from "react-icons/fc";

const FAQ = () => {
    return (
        <div className="container mx-auto p-10">
            <SectionTitle 
                title="Frequently Asked Questions" 
                subtitle="Your questions answered" 
            />

            <div className="flex flex-col md:flex-row gap-10">
                {/* Left Icon */}
                <div className="flex justify-center items-center md:w-1/2">
                    <FcFaq className="text-[40vh]" />
                </div>

                {/* FAQ List */}
                <div className="md:w-1/2 space-y-4">
                    <h3 className="text-xl font-bold mb-4">General Questions</h3>

                    <div className="collapse collapse-plus bg-base-200">
                        <input type="radio" name="faq-accordion" defaultChecked />
                        <div className="collapse-title text-lg font-medium">
                            What is Bike Zone?
                        </div>
                        <div className="collapse-content text-sm">
                            <p>
                                Bike Zone is your one-stop online and offline store for 
                                bikes, parts, and accessories. We offer everything from 
                                premium bikes to budget-friendly options with delivery 
                                across Bangladesh.
                            </p>
                        </div>
                    </div>

                    <div className="collapse collapse-plus bg-base-200">
                        <input type="radio" name="faq-accordion" />
                        <div className="collapse-title text-lg font-medium">
                            How can I contact customer support?
                        </div>
                        <div className="collapse-content text-sm">
                            <p>
                                You can reach our support team via email at 
                                <span className="text-primary font-semibold"> support@bikezone.com</span>, 
                                or call us at <span className="font-semibold">+880-1234-567890</span>. 
                                We are available 9 AM – 9 PM, every day.
                            </p>
                        </div>
                    </div>

                    <div className="collapse collapse-plus bg-base-200">
                        <input type="radio" name="faq-accordion" />
                        <div className="collapse-title text-lg font-medium">
                            What is your return policy?
                        </div>
                        <div className="collapse-content text-sm">
                            <p>
                                We offer a 7-day return policy for unused items with the 
                                original receipt and packaging. Please check our 
                                “Return & Refund” page for detailed terms and conditions.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FAQ;

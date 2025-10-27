import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import img from './assets/building.png'



const SalesRepPortfolio = () => {
  const [activeTab, setActiveTab] = useState('about');
  const [images, setImages] = useState([
    img,
    img,
    img,
    
  ]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleAddImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setImages([...images, event.target.result]);
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const tabContent = {
    about: (
      <>
        <p className="text-[#969696] text-[20px] leading-[30px] mb-[25px]">
          Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.
        </p>
        <p className="text-[#969696] text-[20px] leading-[30px]">
          I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years my wife Tiffany and my 4 year old twin daughters- Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9-10 AM. This is a...
        </p>
      </>
    ),
    experiences: (
      <>
        <p className="text-[#969696] text-[20px] leading-[30px] mb-[25px]">
          With over 3 years at Salesforce, I've helped numerous clients optimize their sales processes and achieve remarkable growth.
        </p>
        <p className="text-[#969696] text-[20px] leading-[30px]">
          My expertise spans CRM implementation, sales strategy, and team training across various industries.
        </p>
      </>
    ),
    recommended: (
      <>
        <p className="text-[#969696] text-[20px] leading-[30px] mb-[25px]">
          Based on your needs, I recommend exploring our Enterprise solutions package with advanced analytics.
        </p>
        <p className="text-[#969696] text-[20px] leading-[30px]">
          I'd be happy to schedule a personalized demo to show you how we can transform your workflow.
        </p>
      </>
    )
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-[#373E44] via-[#191B1F] to-[#191B1F]">
      <div className="flex min-h-screen">
        {/* Left Half - Empty */}
        <div className="hidden lg:block lg:w-1/2"></div>

        {/* Right Half - Widgets */}
        <div className="w-full lg:w-1/2 flex items-center justify-center lg:justify-start p-4 lg:p-0 lg:pr-[100px]">
          <div className="w-full max-w-[720px] space-y-5 lg:pl-10">
            {/* About Me Widget */}
            <div className="w-full bg-[#363C43] rounded-[18.89px] shadow-[5.67px_5.67px_3.78px_0px_rgba(0,0,0,0.4)] px-4 pt-[13px] pb-[23px] lg:px-5 lg:pt-[17px] lg:pb-[25px]">
              {/* Question mark icon */}
              <div className="mb-[17px]">
                <div className="w-6 h-6 rounded-full bg-[#4A4E54] flex items-center justify-center shadow-[0px_4px_4px_0px_rgba(0,0,0,0.33)]">
                  <span className="text-[#A3ADB2] text-[14px] font-bold">?</span>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-1.5 mb-7 bg-[#171717] p-1.5 rounded-[23px] shadow-[inset_0px_3.26px_3.26px_0px_rgba(0,0,0,0.25)]">
                <button
                  onClick={() => setActiveTab('about')}
                  className={`flex-1 px-4 lg:px-6 py-2.5 rounded-4 text-[16px] lg:text-[18px] font-medium transition-all duration-300 ${
                    activeTab === 'about'
                      ? 'bg-[#28292F] text-white shadow-[13.49px_16.87px_67.47px_0px_rgba(0,0,0,0.48),inset_0px_3.26px_3.26px_0px_rgba(255,255,255,0.05)]'
                      : 'text-[#A3ADB2] hover:text-[#c5c5c5]'
                  }`}
                >
                  About Me
                </button>
                <button
                  onClick={() => setActiveTab('experiences')}
                  className={`flex-1 px-4 lg:px-6 py-2.5 rounded-4 text-[16px] lg:text-[18px] font-medium transition-all duration-300 ${
                    activeTab === 'experiences'
                      ? 'bg-[#28292F] text-white shadow-[13.49px_16.87px_67.47px_0px_rgba(0,0,0,0.48),inset_0px_3.26px_3.26px_0px_rgba(255,255,255,0.05)]'
                      : 'text-[#A3ADB2] hover:text-[#c5c5c5]'
                  }`}
                >
                  Experiences
                </button>
                <button
                  onClick={() => setActiveTab('recommended')}
                  className={`flex-1 px-4 lg:px-6 py-2.5 rounded-4 text-[16px] lg:text-[18px] font-medium transition-all duration-300 ${
                    activeTab === 'recommended'
                      ? 'bg-[#28292F] text-white shadow-[13.49px_16.87px_67.47px_0px_rgba(0,0,0,0.48),inset_0px_3.26px_3.26px_0px_rgba(255,255,255,0.05)]'
                      : 'text-[#A3ADB2] hover:text-[#c5c5c5]'
                  }`}
                >
                  Recommended
                </button>
              </div>

              {/* Content */}
              <div className="overflow-y-auto max-h-[175px] px-[3px] scrollbar-thin scrollbar-thumb-[#4A4E54] scrollbar-track-transparent">
                {tabContent[activeTab]}
              </div>
            </div>

            {/* Divider Line */}
            <div className="w-[612px] h-1 bg-[#363C43] rounded-full shadow-[0px_4px_4px_0px_rgba(0,0,0,0.33)] mx-auto"></div>

            {/* Gallery Widget */}
            <div className="w-full bg-[#363C43] rounded-[18.89px] shadow-[5.67px_5.67px_3.78px_0px_rgba(0,0,0,0.4)] px-4 pt-[18px] pb-[23px] lg:px-5 lg:pt-5 lg:pb-[25px]">
              <div className="flex items-center justify-between mb-[45px]">
                <div className="flex items-center gap-[13px]">
                  <div className="w-6 h-6 rounded-full bg-[#4A4E54] flex items-center justify-center shadow-[0px_4px_4px_0px_rgba(0,0,0,0.33)]">
                    <span className="text-[#A3ADB2] text-[14px] font-bold">?</span>
                  </div>
                  <h2 className="text-white text-[18px] lg:text-[20px] font-medium tracking-wide">Gallery</h2>
                </div>

                <div className="flex items-center gap-5 lg:gap-[25px]">
                  <button
                    onClick={handleAddImage}
                    className="flex items-center gap-1.5 lg:gap-2.5 px-4 lg:px-[22px] py-[11px] lg:py-[13px] bg-[#FFFFFF08] hover:bg-[#FFFFFF15] text-white rounded-[104px] transition-all duration-300 shadow-[0px_3.26px_3.26px_0px_rgba(255,255,255,0.15),inset_0px_-0.96px_0px_0px_rgba(255,255,255,0.2),inset_0px_0.96px_0px_0px_rgba(255,255,255,0.2),inset_-0.96px_0px_0px_0px_rgba(255,255,255,0.2),inset_0.96px_0px_0px_0px_rgba(255,255,255,0.2)] text-[11px] lg:text-[12px] font-extrabold uppercase"
                  >
                    <Plus className="w-3.5 h-3.5 lg:w-4 lg:h-4" strokeWidth={3} />
                    ADD IMAGE
                  </button>
                  <button
                    onClick={prevImage}
                    className="w-10 h-10 lg:w-[45px] lg:h-[45px] bg-linear-to-b from-[#303439] to-[#161718] hover:from-[#3a3f44] hover:to-[#1f2123] rounded-full flex items-center justify-center transition-all duration-300 shadow-[4px_5px_30px_5px_rgba(16,18,19,1),-5px_-3px_30px_-10px_rgba(150,190,231,1)]"
                  >
                    <ChevronLeft className="w-4 h-4 lg:w-6 lg:h-6 text-[#6F787C]" strokeWidth={2.5} />
                  </button>
                  <button
                    onClick={nextImage}
                    className="w-10 h-10 lg:w-[45px] lg:h-[45px] bg-linear-to-b from-[#303439] to-[#161718] hover:from-[#3a3f44] hover:to-[#1f2123] rounded-full flex items-center justify-center transition-all duration-300 shadow-[4px_5px_30px_5px_rgba(16,18,19,1),-5px_-3px_30px_-10px_rgba(150,190,231,1)]"
                  >
                    <ChevronRight className="w-5 h-5 lg:w-5 lg:h-5 text-[#6F787C]" strokeWidth={2.5} />
                  </button>
                </div>
              </div>

              {/* Gallery Images */}
              <div className="relative">
                <div className="grid grid-cols-3 gap-3.5 lg:gap-[17px]">
                  {images.slice(0, 3).map((img, index) => (
                    <div
                      key={index}
                      className={`aspect-square rounded-[20px] lg:rounded-3xl overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer ${
                        index === currentImageIndex % 3 ? 'grayscale-0 ring-2 ring-[#4A4E54]' : 'grayscale hover:grayscale-0'
                      }`}
                      onClick={() => setCurrentImageIndex(index)}
                    >
                      <img
                        src={img}
                        alt={`Gallery ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                
                {/* Grid dots indicator */}
                <div className="absolute left-4 lg:left-[18px] top-4 lg:top-[18px]">
                  <div className="grid grid-cols-3 gap-[3px] lg:gap-1">
                    {[...Array(9)].map((_, i) => (
                      <div key={i} className="w-[7px] h-[7px] lg:w-2 lg:h-2 bg-[#4A4E54] rounded-xs" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesRepPortfolio;
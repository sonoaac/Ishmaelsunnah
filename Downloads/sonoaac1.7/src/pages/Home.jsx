

import React from 'react';
import DemoShowcase from '../components/DemoShowcase';
import QuoteBooklet from '../components/QuoteBooklet';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      {/* Hero Section with Branding on Top Left */}
      <div className="w-full pt-12 pb-16 px-6" style={{ background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.03) 0%, rgba(244, 114, 182, 0.03) 100%)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-8 max-w-xl">
            {/* SWS Title */}
            <div>
              <h1 className="text-6xl md:text-7xl font-extrabold mb-2">
                <span className="bg-gradient-to-r from-pink-500 to-green-500 bg-clip-text text-transparent">S</span>
                <span className="bg-gradient-to-r from-green-500 to-pink-500 bg-clip-text text-transparent">W</span>
                <span className="bg-gradient-to-r from-pink-500 to-green-500 bg-clip-text text-transparent">S</span>
              </h1>
              <p className="text-2xl font-bold text-gray-900">Sonoaac Web Services</p>
            </div>
            
            {/* Description */}
            <p className="text-lg text-gray-700 leading-relaxed max-w-md">
              Build your dream digital presence. Small business owners, customize your website with us for a fraction of the agency cost. Or build a custom PC that fits your specific needs.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/services?tab=website"
                className="px-8 py-3 bg-gradient-to-r from-pink-500 to-green-500 text-white font-semibold rounded-lg hover:from-green-600 hover:to-pink-600 transition text-center"
              >
                Build my Website
              </Link>
              <Link 
                to="/build-pc"
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-pink-500 text-white font-semibold rounded-lg hover:from-pink-600 hover:to-green-600 transition text-center"
              >
                Build a PC
              </Link>
              <Link 
                to="/services"
                className="px-8 py-3 border-2 border-gray-400 text-gray-900 font-semibold rounded-lg hover:border-gray-600 transition text-center"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="flex pl-14" style={{ fontSize: '13pt', background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.03) 0%, rgba(244, 114, 182, 0.03) 100%)' }}>
        {/* Right Side - PC Build Promo: 5 images in grid, larger */}
        <div className="w-full flex flex-col items-center justify-start p-4" style={{ fontSize: '13pt', paddingTop: '80px' }}>
          <div className="flex flex-col w-full max-w-2xl items-center">
            <div className="mb-2 flex justify-center items-center w-full" style={{ fontSize: '13pt' }}>
              <span className="text-2xl font-bold text-white italic drop-shadow-lg transform -rotate-6 bg-gradient-to-r from-pink-500 to-green-500 px-4 py-1.5 rounded-2xl shadow-lg" style={{ fontSize: '13pt' }}>
                Build PC with us for <span className="text-pink-200">half the price</span>
              </span>
            </div>
            <div className="flex gap-3 w-full justify-center" style={{ fontSize: '13pt' }}>
              <img src="/gempages.webp" srcSet="/gempages.webp 1x" sizes="(min-width: 1024px) 50vw, 100vw" alt="Gem Pages" className="object-cover h-56 w-full" style={{imageRendering: 'auto', border: 'none', boxShadow: 'none', borderRadius: 0}} />
              <img src="/gempages1.webp" srcSet="/gempages1.webp 1x" sizes="(min-width: 1024px) 50vw, 100vw" alt="Gem Pages 1" className="object-cover h-56 w-full" style={{imageRendering: 'auto', border: 'none', boxShadow: 'none', borderRadius: 0}} />
            </div>
          </div>
        </div>
      </div>
      {/* Small business info as plain text below main content */}
      <div className="w-full pl-16 pr-6 py-4" style={{ fontSize: '13pt', background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.03) 0%, rgba(244, 114, 182, 0.03) 100%)' }}>
        <h2 className="text-2xl font-bold text-green-700 mb-1 text-left" style={{ fontSize: '13pt' }}>Small business</h2>
        <p className="text-gray-700 leading-relaxed text-left" style={{ fontSize: '13pt' }}>
          Most people forget that to start a business you need reach you have to spend, but not continuously. Having to pay one time vs paying over time to keep your site active can cause unexpected issues. Hosting your website on a third party: what if they shut down? What now? You look for another with an even higher monthly price?<br /><br />
          We let you customize your website and you get to choose exactly how you want it to look not pre formatted, not dragging and dropping. It will look unique to your standard and there are no restrictions. After all, you fully own it.
        </p>
      </div>
      <DemoShowcase />
      <QuoteBooklet open={false} onClose={() => {}} />
    </>
  );
}

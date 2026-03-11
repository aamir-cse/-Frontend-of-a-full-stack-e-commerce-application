const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-10 pb-6">
      
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">

        {/* About */}
        <div>
          <h3 className="text-gray-400 text-sm font-semibold mb-4 uppercase">
            About
          </h3>
          <ul className="space-y-2 text-sm">
            <li  className="hover:text-white cursor-pointer"><a href="https://www.flipkart.com/" className="hover:text-white cursor-pointer">Contact Us</a></li>
            <li href="#" className="hover:text-white cursor-pointer">About Us</li>
            <li href="#" className="hover:text-white cursor-pointer">Careers</li>
            <li href="#" className="hover:text-white cursor-pointer">Press</li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="text-gray-400 text-sm font-semibold mb-4 uppercase">
            Help
          </h3>
          <ul className="space-y-2 text-sm">
            <li href="#" className="hover:text-white cursor-pointer">Payments</li>
            <li href="#" className="hover:text-white cursor-pointer">Shipping</li>
            <li href="#" className="hover:text-white cursor-pointer">Cancellation</li>
            <li href="#" className="hover:text-white cursor-pointer">FAQ</li>
          </ul>
        </div>

        {/* Policy */}
        <div>
          <h3 className="text-gray-400 text-sm font-semibold mb-4 uppercase">
            Policy
          </h3>
          <ul className="space-y-2 text-sm">
            <li href="#" className="hover:text-white cursor-pointer">Return Policy</li>
            <li href="#" className="hover:text-white cursor-pointer">Terms Of Use</li>
            <li href="#" className="hover:text-white cursor-pointer">Security</li>
            <li href="#" className="hover:text-white cursor-pointer">Privacy</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-gray-400 text-sm font-semibold mb-4 uppercase">
            Social
          </h3>
          <ul className="space-y-2 text-sm">
            <li href="#" className="hover:text-white cursor-pointer">Facebook</li>
            <li href="#" className="hover:text-white cursor-pointer">Twitter</li>
            <li href="#" className="hover:text-white cursor-pointer">YouTube</li>
          </ul>
        </div>

        {/* Address */}
        <div className="col-span-2">
          <h3 className="text-gray-400 text-sm font-semibold mb-4 uppercase">
            Registered Office Address
          </h3>
          <p className="text-sm leading-6">
            E-Shop Pvt Ltd, <br />
            123, Business Park, <br />
            Mumbai, Maharashtra, India <br />
            CIN : U12345MH2024PTC123456 <br />
            Telephone: 1800 000 0000
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-10 pt-6">

        {/* Bottom Section */}
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm gap-4">
          
          <div className="flex gap-6 flex-wrap justify-center md:justify-start">
            <span className="hover:text-white cursor-pointer">Become a Seller</span>
            <span className="hover:text-white cursor-pointer">Advertise</span>
            <span className="hover:text-white cursor-pointer">Gift Cards</span>
            <span className="hover:text-white cursor-pointer">Help Center</span>
          </div>

          <div className="text-gray-400">
            © 2026 E-Shop.com
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
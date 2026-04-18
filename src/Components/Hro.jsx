import React from 'react';
import { Button } from 'react-bootstrap';
import { motion } from 'motion/react'; //

function Hro() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-5 mb-5 rounded-5 text-white"
      style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url("https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200")',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <h5 className="mb-3">Welcome To Cyborg</h5>
      <h1 className="display-3 fw-bold mb-4">
        <span className="text-pink">BROWSE</span> OUR POPULAR GAMES HERE
      </h1>
      <Button className="btn-pink">Browse Now</Button>
    </motion.div>
  );
}
export default Hro;
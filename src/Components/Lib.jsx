import React from 'react';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { motion } from 'motion/react'; //

const games = [
  { id: 1, name: 'Fortnite', cat: 'Battle Royale', rate: '4.8', img: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwallpapercave.com%2Fwp%2Fwp15601425.jpg&f=1&nofb=1&ipt=a676208b3339597cb78b696632abca8975693da1b5f87d4b847d5eebdea85d42' },
  { id: 2, name: 'PUBG', cat: 'Survival', rate: '4.7', img: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fstatic0.gamerantimages.com%2Fwordpress%2Fwp-content%2Fuploads%2F2024%2F07%2Fpubg-battlegrounds.jpg&f=1&nofb=1&ipt=59e6ad1f2d845cc02942f0ad7920b02663a4cdf7009bb119777be1d175734ca8' },
  { id: 3, name: 'Dota 2', cat: 'MOBA', rate: '4.8', img: 'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fdotesports.com%2Fwp-content%2Fuploads%2F2023%2F04%2Fdota-2-hero-roster.jpg%3Fw%3D1200&f=1&nofb=1&ipt=07ebb802e69799b6d92559a46a160b8d72519d00142903e20da64211568177ce' },
  { id: 4, name: 'CS-GO', cat: 'FPS', rate: '4.9', img: 'https://media.steampowered.com/apps/csgo/blog/images/fb_image.png' },
];

function Lib() {
  return (
<div className="pb-5 w-100">
      <h3 className="mb-5 text-center display-5 fw-bold">
        Most Popular <span className="text-pink">Right Now</span>
      </h3>
      {/* Use fluid rows to take up space */}
      <Row className="g-4">
        {games.map((game, i) => (
          <Col xs={12} sm={6} lg={3} key={game.id}>
            <motion.div 
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="game-card border-0 h-100 shadow-lg">
                <div className="img-container" style={{ height: '200px', overflow: 'hidden', borderRadius: '20px' }}>
                  <Card.Img 
                    variant="top" 
                    src={game.img} 
                    style={{ height: '100%', objectFit: 'cover' }} 
                  />
                </div>
                <Card.Body className="px-0 pt-3 text-white">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h5 className="fw-bold mb-0">{game.name}</h5>
                      <small className="text-muted">{game.cat}</small>
                    </div>
                    <div className="text-pink fw-bold">⭐ {game.rate}</div>
                  </div>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        ))}
      </Row>
    </div>
  );
}
export default Lib;
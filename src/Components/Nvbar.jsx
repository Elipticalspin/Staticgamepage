import React , { useState }from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';

function Nvbar() {

  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  // Listen to scroll changes to determine direction
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    // If scrolling down and past the top, hide. If scrolling up, show.
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (

    <motion.div
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.55, ease: "easeInOut" }}
      style={{ position: "sticky", top: 0, zIndex: 1050, width: "100%" }}
    >

<Navbar expand="lg" variant="dark" className="px-4 py-3 sticky-top glass-nav" style={{ backgroundColor: 'rgba(15, 16, 17, 0.95)' }}>
      <Container fluid>
        <Navbar.Brand href="#" className="fw-bold fs-3">
          <span className="text-pink">CYBORG</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link href="#" className="mx-2 text-white opacity-75">Platform</Nav.Link>
            <Nav.Link href="#" className="mx-2 text-white opacity-75">Connect</Nav.Link>
            <Button className="btn-pink rounded-pill ms-lg-3 px-4">Join Now</Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </motion.div>
  );
}

export default Nvbar;
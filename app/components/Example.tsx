import { useRef, useState } from "react"
import gsap from "gsap";

const Example = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const containerTwoRef = useRef<HTMLDivElement>(null);
  const menuToggleRef = useRef<HTMLDivElement>(null);
  const openRef = useRef<HTMLParagraphElement>(null);
  const closeRef = useRef<HTMLParagraphElement>(null);
  const menuOverlayRef = useRef<HTMLDivElement>(null);
  const menuContentRef = useRef<HTMLDivElement>(null);
  const menuPreviewImgRef = useRef<HTMLDivElement>(null);

  const resetPreviewImg = () => {
    if (!menuPreviewImgRef.current) return;
    menuPreviewImgRef.current.innerHTML = "";
    const defaultPreviewImg = document.createElement("img");
    defaultPreviewImg.src = "/development.jpg";
    menuPreviewImgRef.current.appendChild(defaultPreviewImg);
  }

  const animateMenuToggle = (isOpening: boolean) => {

    gsap.from(isOpening ? openRef.current : closeRef.current, {
      x: isOpening ? -5 : 5,
      y: isOpening ? -10 : 10,
      rotation: isOpening ? -5 : 5,
      opacity: 0,
      delay: 0.25,
      duration: 0.5,
      ease: "power2.out"
    });

    gsap.to(isOpening ? closeRef.current : openRef.current, {
      x: 0,
      y: 0,
      rotation: 0,
      opacity: 1,
      duration: 0.5,
      delay: 0.5,
      ease: "power2.out"
    });
  }


  const openMenu = () => {
    if (isAnimating || isOpen) return;
    setIsAnimating(true);

    gsap.to(containerRef.current, {
      rotation: 10,
      x: 300,
      y: 450,
      scale: 1.5,
      duration: 1.25,
      ease: "power4.inOut"
    });

    animateMenuToggle(true);

    gsap.to(menuContentRef.current, {
      rotation: 0,
      x: 0,
      y: 0,
      scale: 1,
      opacity: 1,
      duration: 1.25,
      ease: "power4.inOut"
    });

    gsap.to([".link a", ".social a"], {
      y: "0%",
      opacity: 1,
      duration: 1,
      delay: 0.75,
      stagger: 0.1,
      ease: "power3.out"
    });

    gsap.to(menuOverlayRef.current, {
      clipPath: "polygon(0 0, 100% 0, 100% 175%, 0% 100%)",
      duration: 1.25,
      ease: "power4.inOut",
      onComplete: () => {
        setIsOpen(true);
        setIsAnimating(false);
      }
    });


  };

  const closeMenu = () => {
    if (isAnimating || !isOpen) return;
    setIsAnimating(true);

    gsap.to(containerRef.current, {
      rotation: 0,
      x: 0,
      y: 0,
      scale: 1,
      duration: 1.25,
      ease: "power4.inOut"
    });

    animateMenuToggle(false);

    gsap.to(menuContentRef.current, {
      rotation: -15,
      x: -100,
      y: -100,
      scale: 1.5,
      opacity: 0.25,
      duration: 1.25,
      ease: "power4.inOut"
    });

    gsap.to(menuOverlayRef.current, {
      clipPath: "polygon(0 0, 100% 0%, 100% 0%, 0% 0%)",
      duration: 1.25,
      ease: "power4.inOut",
      onComplete: () => {
        setIsOpen(false);
        setIsAnimating(false);

        gsap.set([".link a", ".social a"], { y: "120%" });

        resetPreviewImg();
      }
    });
  };

  const handleOpenMenu = () => {
    if (!isOpen) openMenu();
    else closeMenu();
  };


  return (
    <section className="example">

      <nav>
        <div className="logo">
          <a href="#">Void Construct</a>
        </div>
        <div className="menu-togle" onClick={handleOpenMenu} ref={menuToggleRef}>
          <p id="menu-open" ref={openRef}>Menu</p>
          <p id="menu-close" ref={closeRef}>Close</p>
        </div>
      </nav>

      <div className="menu-overlay" ref={menuOverlayRef}>
        <div className="menu-content" ref={menuContentRef}>
          <div className="menu-items">
            <div className="col-lg">
              <div className="menu-preview-img" ref={menuPreviewImgRef}><img src="development.jpg" alt="1" /></div>
            </div>
            <div className="col-sm">
              <div className="menu-links">
                <div className="link">
                  <a href="#" data-img="development.jpg">Development</a>
                </div>
                <div className="link">
                  <a href="#" data-img="design.jpg">Design</a>
                </div>
                <div className="link">
                  <a href="#" data-img="branding.jpg">Branding</a>
                </div>
                <div className="link">
                  <a href="#" data-img="connect.jpg">Connect</a>
                </div>
              </div>
              <div className="menu-socials">
                <div className="social"><a href="#">Behance</a></div>
                <div className="social"><a href="#">Dribbble</a></div>
                <div className="social"><a href="#">Instagram</a></div>
                <div className="social"><a href="#">Linkedin</a></div>
              </div>
            </div>
          </div>
          <div className="menu-footer">
            <div className="col-lg">
              <a href="#">Run Sequence</a>
            </div>
            <div className="col-sm">
              <a href="#">Origin</a>
              <a href="#">Join Signal</a>
            </div>
          </div>
        </div>
      </div>

      <div className="container" ref={containerRef}>
        <section className="heros">
          <div className="heros-img"><img src="/design.jpg" alt="hero" /></div>
          <h1>Design beautiful messages to connect with your the heart</h1>
        </section>
      </div>

    </section>
  )
};

export default Example;
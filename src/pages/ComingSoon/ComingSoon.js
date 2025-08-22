import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import logo from "../../assets/images/nupilogo.png";
import bg from "../../assets/images/bg/nupi-bg.png";
import SplitText from "../../components/AnimationReact/SplitText/SplitText";

const ComingSoon = () => {
  const containerRef = useRef(null);
  const bgRef = useRef(null);
  const logoRef = useRef(null);
  const socialIconsRef = useRef([]);
  const subtitleRef = useRef(null);
  const mainTitleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline for coordinated animations
      const tl = gsap.timeline();

      // Initial states - hide elements
      gsap.set([logoRef.current, subtitleRef.current, mainTitleRef.current], {
        opacity: 0,
        y: 50
      });
      
      gsap.set(socialIconsRef.current, {
        opacity: 0,
        scale: 0,
      });

      gsap.set(bgRef.current, {
        scale: 1.1,
        opacity: 0
      });

      // Background animation
      tl.to(bgRef.current, {
        opacity: 0.15,
        scale: 1,
        duration: 2,
        ease: "power2.out"
      }, 0);

      // Logo animation
      tl.to(logoRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "back.out(1.7)"
      }, 0.5);

      // Main title animation
      tl.to(mainTitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out"
      }, 1);

      // Subtitle animation (will work with SplitText)
      tl.to(subtitleRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out"
      }, 1.2);

      // Social icons staggered animation
      tl.to(socialIconsRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: "back.out(1.7)",
        stagger: 0.1
      }, 1.5);

      // Continuous animations
      // Logo gentle float
      gsap.to(logoRef.current, {
        y: -10,
        duration: 3,
        ease: "power1.inOut",
      
      });

      // Background subtle movement
      gsap.to(bgRef.current, {
        scale: 1.05,
        duration: 20,
        ease: "none",

      });

      // Social icons hover animations
      socialIconsRef.current.forEach((icon, index) => {
        if (icon) {
          // Continuous subtle rotation
          gsap.to(icon, {
            duration: 15 + index * 2, // Different speeds for each icon
            ease: "none",
            repeat: -1
          });

          // Add hover effect
          const handleMouseEnter = () => {
            gsap.to(icon, {
              scale: 1.2,
              duration: 0.3,
              ease: "power2.out"
            });
          };

          const handleMouseLeave = () => {
            gsap.to(icon, {
              scale: 1,
              duration: 0.3,
              ease: "power2.out"
            });
          };

          icon.addEventListener('mouseenter', handleMouseEnter);
          icon.addEventListener('mouseleave', handleMouseLeave);

          // Cleanup function will remove these listeners
          return () => {
            icon.removeEventListener('mouseenter', handleMouseEnter);
            icon.removeEventListener('mouseleave', handleMouseLeave);
          };
        }
      });
  

    }, containerRef);

    return () => ctx.revert(); // Cleanup
  }, []);

  return (
    <div 
      ref={containerRef}
      className="bg-[#EEC55C] h-screen overflow-hidden relative flex items-center justify-center"
    >
      <div className="absolute inset-0 z-0">
        <img
          ref={bgRef}
          className="min-h-full min-w-full object-cover"
          src={bg}
          alt="Logo"
        />
      </div>
      
      <div className="absolute bottom-[10%] right-[10%] flex items-center gap-4">
        <div 
          ref={(el) => (socialIconsRef.current[0] = el)}
          className="flex items-center justify-center border h-[75px] w-[75px] rounded-full border-[#2D2E83] cursor-pointer"
        >
          <svg
            width="25"
            height="48"
            viewBox="0 0 25 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M24.9855 21.0483L24.3859 25.9014C24.3382 26.2926 24.1505 26.6528 23.8579 26.9143C23.5654 27.1759 23.1882 27.3208 22.7971 27.3219H15.0072V47.6124C14.183 47.6873 13.3514 47.7238 12.5072 47.7238C10.6605 47.725 8.8181 47.5415 7.00725 47.1761V27.3219H1C0.734598 27.3204 0.480529 27.2133 0.293199 27.0238C0.105869 26.8343 0.000474333 26.5779 0 26.3104L0 20.2376C0.000474333 19.9701 0.105869 19.7137 0.293199 19.5242C0.480529 19.3347 0.734598 19.2275 1 19.2261H6.99819V10.1188C6.99557 8.79262 7.25215 7.47891 7.75328 6.25266C8.25441 5.02642 8.99027 3.91166 9.91886 2.97204C10.8474 2.03242 11.9506 1.28634 13.1652 0.7764C14.3799 0.266456 15.6824 0.00263488 16.9982 0L23.9964 0C24.2624 0.00048267 24.5174 0.107208 24.7055 0.296799C24.8936 0.486391 24.9995 0.743393 25 1.01152V7.08426C24.9995 7.35175 24.8941 7.60821 24.7068 7.79769C24.5195 7.98718 24.2654 8.09433 24 8.09578H19C18.4735 8.09649 17.9522 8.20179 17.4661 8.40565C16.9799 8.60951 16.5384 8.90794 16.1668 9.28386C15.7951 9.65979 15.5006 10.1059 15.3001 10.5966C15.0996 11.0873 14.997 11.613 14.9982 12.1437V19.2261H23.3967C23.6243 19.2269 23.849 19.2764 24.0562 19.3713C24.2633 19.4661 24.4481 19.6043 24.5983 19.7766C24.7485 19.9488 24.8607 20.1513 24.9274 20.3705C24.9942 20.5897 25.014 20.8208 24.9855 21.0483Z"
              fill="#2D2E83"
            />
          </svg>
        </div>
        
        <div 
          ref={(el) => (socialIconsRef.current[1] = el)}
          className="flex items-center justify-center border h-[75px] w-[75px] rounded-full border-[#2D2E83] cursor-pointer"
        >
          <svg
            width="46"
            height="46"
            viewBox="0 0 46 46"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M34.8967 0H11.1033C8.1587 0.000585116 5.33487 1.17058 3.25273 3.25273C1.17058 5.33487 0.000585116 8.1587 0 11.1033L0 34.8967C0.000585116 37.8413 1.17058 40.6651 3.25273 42.7473C5.33487 44.8294 8.1587 45.9994 11.1033 46H34.8967C37.8411 45.9988 40.6646 44.8286 42.7466 42.7466C44.8286 40.6646 45.9988 37.8411 46 34.8967V11.1033C45.9994 8.1587 44.8294 5.33487 42.7473 3.25273C40.6651 1.17058 37.8413 0.000585116 34.8967 0ZM42.0341 34.1022C42.0306 36.2048 41.1938 38.2202 39.707 39.707C38.2202 41.1938 36.2048 42.0306 34.1022 42.0341H11.8956C9.79454 42.0282 7.78134 41.1904 6.29649 39.7039C4.81164 38.2174 3.97605 36.2033 3.97256 34.1022V11.8956C3.97838 9.79607 4.815 7.78419 6.2996 6.2996C7.78419 4.815 9.79607 3.97838 11.8956 3.97256H34.1022C36.2033 3.97605 38.2174 4.81164 39.7039 6.29649C41.1904 7.78134 42.0282 9.79454 42.0341 11.8956V34.1022Z"
              fill="#2D2E83"
            />
            <path
              d="M23.0231 11.1033C20.6697 11.1028 18.3691 11.8003 16.4122 13.1075C14.4552 14.4147 12.9299 16.2728 12.0291 18.447C11.1284 20.6211 10.8925 23.0135 11.3516 25.3217C11.8106 27.6298 12.9438 29.75 14.6078 31.4141C16.2719 33.0782 18.3921 34.2114 20.7003 34.6704C23.0084 35.1294 25.4008 34.8936 27.575 33.9928C29.7491 33.092 31.6073 31.5667 32.9144 29.6098C34.2216 27.6528 34.9191 25.3522 34.9187 22.9989C34.9169 19.8445 33.6631 16.8198 31.4326 14.5893C29.2021 12.3589 26.1774 11.105 23.0231 11.1033ZM23.0231 30.9307C21.4542 30.9312 19.9204 30.4664 18.6158 29.5951C17.3111 28.7238 16.2941 27.4851 15.6934 26.0358C15.0927 24.5865 14.9353 22.9916 15.2411 21.4528C15.5469 19.914 16.3022 18.5005 17.4114 17.391C18.5206 16.2815 19.9339 15.5258 21.4726 15.2196C23.0113 14.9133 24.6063 15.0703 26.0557 15.6706C27.5052 16.2708 28.7442 17.2875 29.6158 18.5919C30.4875 19.8964 30.9527 21.43 30.9527 22.9989C30.9492 25.1011 30.1127 27.1162 28.6265 28.6029C27.1402 30.0896 25.1253 30.9267 23.0231 30.9307Z"
              fill="#2D2E83"
            />
            <path
              d="M35.7112 12.6901C37.0251 12.6901 38.0903 11.625 38.0903 10.311C38.0903 8.99705 37.0251 7.93188 35.7112 7.93188C34.3972 7.93188 33.332 8.99705 33.332 10.311C33.332 11.625 34.3972 12.6901 35.7112 12.6901Z"
              fill="#2D2E83"
            />
          </svg>
        </div>
        
        <div 
          ref={(el) => (socialIconsRef.current[2] = el)}
          className="flex items-center justify-center border h-[75px] w-[75px] rounded-full border-[#2D2E83] cursor-pointer"
        >
          <svg
            width="43"
            height="39"
            viewBox="0 0 43 39"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M26.7953 15.9068L41.651 0H36.011L24.3523 12.4813L15.4267 0H0L15.6152 21.8256L0 38.5517H5.63995L18.0619 25.2529L27.5733 38.5517H43L26.7953 15.9068ZM7.94619 4.08952H13.3237L35.052 34.4622H29.6744L7.94619 4.08952Z"
              fill="#2D2E83"
            />
          </svg>
        </div>
        
        <div 
          ref={(el) => (socialIconsRef.current[3] = el)}
          className="flex items-center justify-center border h-[75px] w-[75px] rounded-full border-[#2D2E83] cursor-pointer"
        >
          <svg
            width="35"
            height="43"
            viewBox="0 0 35 43"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M24.7913 30.7286V12.4372C24.7913 12.4372 26.8467 15.8744 34.2778 16.0862C34.3722 16.0879 34.466 16.0707 34.5536 16.0356C34.6413 16.0005 34.7211 15.9482 34.7884 15.8817C34.8556 15.8153 34.909 15.736 34.9453 15.6486C34.9817 15.5612 35.0003 15.4674 35 15.3727V10.202C34.9982 10.0176 34.9256 9.84085 34.7973 9.70867C34.669 9.57648 34.4949 9.499 34.3111 9.49231C28.5485 9.16346 25.8116 4.7304 25.5431 0.663356C25.5277 0.480708 25.4438 0.310719 25.3084 0.187638C25.173 0.0645577 24.9962 -0.00246652 24.8135 6.94211e-05H18.9379C18.7498 6.94211e-05 18.5694 0.0750406 18.4364 0.20849C18.3034 0.34194 18.2287 0.522936 18.2287 0.711663V29.7867C18.2287 32.9452 15.8214 35.6931 12.6734 35.8417C11.1793 35.9078 9.71692 35.3957 8.58825 34.4112C7.45957 33.4266 6.75078 32.0448 6.6082 30.5511C6.46562 29.0574 6.90015 27.5657 7.82206 26.3842C8.74398 25.2026 10.0829 24.4213 11.5624 24.2017C12.057 24.1322 12.5584 24.1247 13.0549 24.1794C13.1548 24.1925 13.2563 24.1842 13.3528 24.1551C13.4493 24.1258 13.5385 24.0764 13.6145 24.01C13.6905 23.9436 13.7515 23.8617 13.7936 23.7699C13.8357 23.678 13.8578 23.5782 13.8585 23.4771V18.2953C13.8601 18.1169 13.7943 17.9446 13.6744 17.813C13.5545 17.6813 13.3894 17.6001 13.2123 17.5855C12.4584 17.5366 11.7018 17.5553 10.9513 17.6413C8.57735 17.921 6.33464 18.8834 4.49321 20.4124C2.65179 21.9415 1.29017 23.972 0.572313 26.2595C-0.145541 28.5471 -0.189017 30.994 0.447119 33.3058C1.08326 35.6175 2.37188 37.6955 4.15782 39.2894C5.94375 40.8833 8.15085 41.9253 10.5133 42.2897C12.8758 42.6542 15.2929 42.3257 17.4736 41.3437C19.6543 40.3618 21.5056 38.7683 22.8046 36.7551C24.1035 34.7419 24.7947 32.3948 24.795 29.9966"
              fill="#2D2E83"
            />
          </svg>
        </div>
        
        <div 
          ref={(el) => (socialIconsRef.current[4] = el)}
          className="flex items-center justify-center border h-[75px] w-[75px] rounded-full border-[#2D2E83] cursor-pointer"
        >
          <svg
            width="47"
            height="34"
            viewBox="0 0 47 34"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M40.8084 0H6.19363C4.55132 -8.72355e-08 2.97626 0.650535 1.81479 1.80855C0.653314 2.96657 0.000535999 4.53725 0 6.1752L0 27.7672C0 29.4055 0.652541 30.9767 1.81407 32.1352C2.9756 33.2936 4.55097 33.9444 6.19363 33.9444H40.8084C42.4507 33.9439 44.0256 33.2929 45.1866 32.1345C46.3477 30.9761 47 29.4052 47 27.7672V6.1752C46.9995 4.5376 46.347 2.96722 45.1859 1.80926C44.0249 0.651306 42.4503 0.000534378 40.8084 0ZM29.0599 18.4611L19.4359 23.2593C19.1811 23.3878 18.8975 23.449 18.6122 23.4371C18.3269 23.4252 18.0494 23.3406 17.8062 23.1914C17.563 23.0423 17.3621 22.8334 17.2228 22.5848C17.0834 22.3363 17.0103 22.0562 17.0102 21.7715V12.175C17.0099 11.89 17.0829 11.6098 17.222 11.3609C17.3612 11.1121 17.5621 10.9029 17.8053 10.7535C18.0486 10.6041 18.3262 10.5194 18.6117 10.5074C18.8972 10.4954 19.1809 10.5566 19.4359 10.6851L29.0599 15.4834C29.3369 15.6218 29.5699 15.8344 29.7327 16.0973C29.8955 16.3603 29.9817 16.6632 29.9817 16.9722C29.9817 17.2813 29.8955 17.5842 29.7327 17.8471C29.5699 18.1101 29.3369 18.3227 29.0599 18.4611Z"
              fill="#2D2E83"
            />
          </svg>
        </div>
      </div>
      
      <div className="relative z-10 text-center flex flex-col items-center justify-center">
        <img 
          ref={logoRef}
          src={logo} 
          className="w-[273px]" 
          alt="NUPI Logo"
        />
        
        <div ref={subtitleRef}>
          <SplitText
            text="We're Brewing Something Fun!"
            className="text-2xl font-semibold text-center text-[#2D2E83] text-alexandria"
            delay={100}
            duration={0.6}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
          />
        </div>
        
        <h2 
          ref={mainTitleRef}
          className="text-[#2D2E83] text-alexandria text-[55px] font-light"
          style={{
            backgroundImage: "linear-gradient(90deg, #2D2E83 25%, #EEC55C 50%, #2D2E83 75%)",
            backgroundSize: "200% 100%",
            backgroundClip: "text",
            WebkitBackgroundClip: "text"
          }}
        >
          Your Daily Dose of Happy
        </h2>
      </div>
    </div>
  );
};

export default ComingSoon;
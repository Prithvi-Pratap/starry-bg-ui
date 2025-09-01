// import { useEffect, useState } from "react";
// import Particles, { initParticlesEngine } from "@tsparticles/react";
// import { loadSlim } from "@tsparticles/slim"; 

// const StarryBackground = () => {
//   const [init, setInit] = useState(false);

//   // this should be run only once per application lifetime
//   useEffect(() => {
//     initParticlesEngine(async (engine) => {
//       // you can load the slim version or the full version
//       await loadSlim(engine);
//     }).then(() => {
//       setInit(true);
//     });
//   }, []);

//   const particlesLoaded = (container) => {
//     console.log(container);
//   };

// const options = {
//     background: {
//       color: {
//         value: "#0d1117", 
//       },
//     },
//     fpsLimit: 60,
//     particles: {
//       number: {
//         value: 400, // <--- I'VE INCREASED THE NUMBER OF STARS HERE
//         density: {
//           enable: true,
//           value_area: 800,
//         },
//       },
//       color: {
//         value: "#ffffff",
//       },
//       shape: {
//         type: "circle",
//       },
//       opacity: {
//         value: { min: 0.1, max: 0.8 },
//         animation: {
//           enable: true,
//           speed: 1,
//           sync: false,
//         },
//       },
//       size: {
//         value: { min: 0.5, max: 2 },
//       },
//       move: {
//         enable: true,
//         speed: 0.5,
//         direction: "top",
//         random: false,
//         straight: true,
//         out_mode: "out",
//       },
//     },
//     interactivity: {
//         events: {
//             onHover: {
//                 enable: true,
//                 mode: "repulse",
//             },
//         },
//         modes: {
//             repulse: {
//                 distance: 50,
//                 duration: 0.4,
//             },
//         },
//     },
//     detectRetina: true,
//   };

//   if (init) {
//     return (
//       <Particles
//         id="tsparticles"
//         particlesLoaded={particlesLoaded}
//         options={options}
//         style={{
//           position: 'absolute',
//           top: 0,
//           left: 0,
//           width: '100%',
//           height: '100%',
//           zIndex: -1, // Make sure it's in the background
//         }}
//       />
//     );
//   }

//   return <></>;
// };

// export default StarryBackground;

// working 2
// import { useEffect, useState } from "react";
// import Particles, { initParticlesEngine } from "@tsparticles/react";
// import { loadFull } from "tsparticles"; // Using full bundle to be safe

// const StarryBackground = () => {
//   const [init, setInit] = useState(false);

//   useEffect(() => {
//     initParticlesEngine(async (engine) => {
//       await loadFull(engine);
//     }).then(() => {
//       setInit(true);
//     });
//   }, []);

//   const particlesLoaded = (container) => {
//     console.log("Particles container loaded", container);
//   };

//   // A new, simpler, and more robust configuration for a parallax effect
//   const options = {
//     background: {
//       color: {
//         value: "#0d1117",
//       },
//     },
//     fpsLimit: 120,
//     interactivity: {
//       events: {
//         onHover: {
//           enable: true,
//           mode: "repulse",
//         },
//       },
//       modes: {
//         repulse: {
//           distance: 100,
//           duration: 0.4,
//         },
//       },
//     },
//     particles: {
//       color: {
//         value: "#ffffff",
//       },
//       move: {
//         direction: "top",
//         enable: true,
//         outModes: {
//           default: "out",
//         },
//         random: false,
//         // Speed is now a randomized range. Slower particles will appear farther away.
//         speed: { min: 0.1, max: 1 },
//         straight: true,
//       },
//       number: {
//         density: {
//           enable: true,
//         },
//         value: 350, // Total number of stars
//       },
//       opacity: {
//         // Opacity is randomized for a twinkling, distant effect
//         value: { min: 0.2, max: 0.8 },
//       },
//       shape: {
//         type: "circle",
//       },
//       size: {
//         // Size is randomized. Smaller stars will appear farther away.
//         value: { min: 0.4, max: 2 },
//       },
//     },
//     detectRetina: true,
//   };

//   if (init) {
//     return (
//       <Particles
//         id="tsparticles"
//         particlesLoaded={particlesLoaded}
//         options={options}
//       />
//     );
//   }

//   return <></>;
// };

// export default StarryBackground;



// 3rd version testing
import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadFull } from "tsparticles"; // Using full bundle is still the safest option

const StarryBackground = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadFull(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesLoaded = (container) => {
    console.log("Particles container loaded successfully");
  };

  // This is a safe, robust configuration using only core features.
  const options = {
    // The background is transparent so the CSS gradient behind it can show.
    background: {
      color: {
        value: "transparent",
      },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: "repulse",
        },
      },
      modes: {
        repulse: {
          distance: 100,
          duration: 2,
          speed:0.1
        },
      },
    },
    particles: {
      color: {
        value: "#ffffff",
      },
      move: {
        direction: "top",
        enable: true,
        outModes: {
          default: "out",
        },
        random: false,
        // The speed is a randomized range to create the parallax effect.
        // We've widened the range to make the effect more noticeable.
        speed: { min: 0.1, max: 1.5 },
        straight: true,
      },
      number: {
        density: {
          enable: true,
        },
        value: 350, // A good number of stars
      },
      opacity: {
        value: { min: 0.2, max: 0.8 },
      },
      shape: {
        type: "circle",
      },
      size: {
        // The size is also a randomized range.
        // Smaller stars moving slower will appear farther away.
        value: { min: 0.3, max: 2.5 },
      },
    },
    detectRetina: true,
  };

  if (init) {
    return (
      <Particles
        id="tsparticles"
        particlesLoaded={particlesLoaded}
        options={options}
      />
    );
  }

  return <></>;
};

export default StarryBackground;
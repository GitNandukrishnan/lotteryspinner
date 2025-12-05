import { useState, useEffect } from 'react';
import bg from './images/Backfaceimage.png';
import background from './images/circlebg.png';
import bottomImg from './images/base.png';
import Spinner from './images/spinbutton.png';
import Congradulation from './images/Congrats.png';
import Spotlight from './images/spotlight.png';

export default function App() {
  const [numbers, setNumbers] = useState(Array(5).fill('0'));
  const [isSpinning, setIsSpinning] = useState(false);
  const [showPrizeText, setShowPrizeText] = useState(false);
  const [spinComplete, setSpinComplete] = useState(false);
  const [textColor, setTextColor] = useState('white');

  const spotlights = Array(5).fill(0);

  const handleSpinClick = () => {
    if (isSpinning) return;

    console.log('Starting spin...');
    setIsSpinning(true);
    setShowPrizeText(false);
    setSpinComplete(false);
    setTextColor('white'); 
    startSpinning();
  };


  const startSpinning = () => {
 
    const updateRandomNumbers = () => {
      const newNumbers = [];
      for (let i = 0; i < 5; i++) {
        newNumbers.push(Math.floor(Math.random() * 10));
      }
      setNumbers(newNumbers);
    };


    const fastSpinInterval = setInterval(updateRandomNumbers, 50); 
    
    setTimeout(() => {
      clearInterval(fastSpinInterval);

 
      const slowSpinInterval = setInterval(updateRandomNumbers, 100); 

  
      setTimeout(() => {
        clearInterval(slowSpinInterval);

        const verySlowInterval = setInterval(updateRandomNumbers, 200);

        setTimeout(() => {
          clearInterval(verySlowInterval);

          const finalNumbers = [];
          for (let i = 0; i < 5; i++) {
            finalNumbers.push(Math.floor(Math.random() * 10));
          }
          setNumbers(finalNumbers);

          setShowPrizeText(true);
          setSpinComplete(true);
          setTextColor('white');

  
          setTimeout(() => {
            setTextColor('#FF0000');
          }, 1000);


          setTimeout(() => {
            setIsSpinning(false);
            console.log('Spin complete! Numbers:', finalNumbers);
          }, 2000); 

        }, 1000);

      }, 2000);

    }, 3000); 
  };

 
  const handleSlotClick = (index) => {
    if (!isSpinning && !spinComplete) {
      const newNumbers = [...numbers];
      newNumbers[index] = Math.floor(Math.random() * 10);
      setNumbers(newNumbers);
      setShowPrizeText(false); 
    }
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
 
      <div
        style={{
          backgroundImage: `url(${bg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          width: '100%',
          height: '100vh',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          backgroundColor: "#0B1952"
        }}
      >

        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center' }}>
          <img src={Congradulation} alt="Congratulations" style={{ width: '90%', maxWidth: '1200px', height: 'auto' }} />
        </div>

 
         
     
        {showPrizeText && (
          <div style={{
    
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            animation: 'prizeTextAppear 1s ease-out forwards',
            zIndex: 10,
          }}>
            <div style={{
          
            }}>
<h1
  style={{
    fontSize: '35px',
    fontWeight: 'bold',
    color: textColor,
    margin: 0,
    fontFamily: "'AspireSCBlackOblique-Regular', cursive",
    filter: 'drop-shadow(0 0 10px rgba(255, 0, 0, 0.8))',
    backgroundColor: 'linear-gradient(#8018C0, #60136C00)',
    WebkitBackgroundClip: 'text',
    letterSpacing: '2.5px',
    cursor: 'default',
    position: 'relative',
    zIndex: 1,
    transition: 'color 1s ease-in-out',
  }}
>
  1st PRIZE
</h1>


            </div>
          </div>
        )}

   
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            width: '90%',
            marginTop: showPrizeText ? '30px' : '50px',
            gap: '30px',
            transition: 'margin-top 0.5s ease',
          }}
        >
          {spotlights.map((_, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                position: 'relative',
                cursor: (isSpinning || spinComplete) ? 'default' : 'pointer',
              }}
              onClick={() => handleSlotClick(index)}
            >
             
              <div
                style={{
                  width: '70px',
                  height: '100px',
                  borderRadius: '15px',
                  marginBottom: '15px',
                  backgroundColor: 'rgba(0, 0, 0, 0.8)',
                  border: `4px solid ${isSpinning ? '#FFD700' : spinComplete ? '#00FF00' : '#B024F2'}`,
                  boxShadow: `0 0 20px ${isSpinning ? 'rgba(255, 215, 0, 0.7)' : spinComplete ? 'rgba(0, 255, 0, 0.7)' : 'rgba(176, 36, 242, 0.6)'}`,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  transform: spinComplete ? 'scale(1.1)' : 'scale(1)',
                  transition: 'all 0.5s ease',
                  zIndex: 5,
                }}
              >
            
                {isSpinning && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: `linear-gradient(45deg, 
                        transparent 30%, 
                        rgba(255, 215, 0, 0.3) 50%, 
                        transparent 70%
                      )`,
                      animation: 'spinLight 0.5s linear infinite',
                    }}
                  />
                )}

     
                {spinComplete && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      background: `radial-gradient(circle at center, 
                        rgba(0, 255, 0, 0.3) 0%, 
                        transparent 70%
                      )`,
                      animation: 'celebratePulse 1s ease-in-out infinite',
                    }}
                  />
                )}

            
                <div
                  style={{
                    width: '85%',
                    height: '85%',
                    backgroundColor: isSpinning
                      ? 'rgba(255, 255, 255, 0.15)'
                      : spinComplete
                        ? 'rgba(0, 255, 0, 0.2)'
                        : 'rgba(255, 255, 255, 0.15)',
                    borderRadius: '10px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  
                    color: isSpinning
                      ? 'linear-gradient(#8018C0, #60136C00)'
                      : spinComplete
                        ? '#00FF00'
                        : 'white',
                    fontSize: '48px',
                    fontWeight: 'bold',
                    fontFamily: 'monospace',
                    textShadow: isSpinning
                      ? '0 0 10px rgba(255, 215, 0, 0.7)'
                      : spinComplete
                        ? '0 0 15px rgba(0, 255, 0, 0.8)'
                        : '0 0 10px rgba(255, 255, 255, 0.7)',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  {numbers[index]}
                </div>
              </div>

             
              <img
                src={Spotlight}
                alt="Spotlight"
                style={{
                  width: '70px',
                  height: '140px',
                  marginTop: '-80px',
         
                  opacity: isSpinning ? 1 : 0.7,
                  animation: isSpinning ? 'spotlightPulse 2s ease-in-out infinite' : 'none',
                  pointerEvents: 'none',
                  userSelect: 'none',
                  
                  
                }}
              />
 
            </div>
            
          ))}
      
<img
  src={background}
  alt="bg-circle"
  style={{
    position: 'absolute',
    top: '10px',       
    left: '50%',
    transform: 'translateX(-50%)',
    width: '90%',
    maxWidth: '1200px',
    height: 'auto',
    zIndex: "100px",
    pointerEvents: 'none',
  }}
/>

        </div>
       
      </div>

      
    
      <img
        src={bottomImg}
        alt="Bottom Decoration"
        style={{ objectFit: 'contain', width: '100%', position: 'absolute', bottom: 0, left: 0 }}
      />

      <div
        style={{
          position: 'absolute',
          bottom: '20px',
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
        }}
      >


        <button
          onClick={handleSpinClick}
          disabled={isSpinning}
          style={{
            border: 'none',
            background: 'transparent',
            padding: 0,
            cursor: (isSpinning || spinComplete) ? 'default' : 'pointer',
            transform: isSpinning ? 'scale(0.95)' : 'scale(1)',
            transition: 'transform 0.3s ease',
            opacity: spinComplete ? 0.7 : 1,
          }}
        >
          <img
            src={Spinner}
            alt="Spin Button"
            style={{
     zIndex: 10,
              filter: isSpinning
                ? 'drop-shadow(0 0 15px rgba(255, 215, 0, 0.8))'
                : spinComplete
                  ? 'drop-shadow(0 0 15px rgba(0, 255, 0, 0.8))'
                  : 'drop-shadow(0 0 5px rgba(255, 215, 0, 0.5))',
              transition: 'filter 0.5s ease',
            }}
          />
        </button>


      </div>

  
      <style>{`
        @keyframes spinLight {
          0% { transform: translateX(-100%) translateY(-100%) rotate(0deg); }
          100% { transform: translateX(100%) translateY(100%) rotate(360deg); }
        }
        
        @keyframes spotlightPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        
        @keyframes buttonSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        
        @keyframes prizeTextAppear {
          0% { 
            transform: scale(0.5) translateY(-50px);
            opacity: 0;
          }
          70% { 
            transform: scale(1.1) translateY(0);
            opacity: 1;
          }
          100% { 
            transform: scale(1) translateY(0);
            opacity: 1;
          }
        }
        
        @keyframes prizeShine {
          0% { transform: translateX(-100%) translateY(-100%) rotate(0deg); }
          100% { transform: translateX(100%) translateY(100%) rotate(360deg); }
        }
        
        @keyframes starTwinkle {
          0%, 100% { 
            transform: scale(1);
            opacity: 1;
          }
          50% { 
            transform: scale(1.3);
            opacity: 0.8;
          }
        }
        
        @keyframes celebratePulse {
          0%, 100% { 
            opacity: 0.3;
            transform: scale(1);
          }
          50% { 
            opacity: 0.5;
            transform: scale(1.05);
          }
        }
        
        @keyframes colorChange {
          0% { color: white; }
          100% { color: red; }
        }
      `}</style>
    </div>
  );
}
import React from 'react';
import { 
  Figma, 
  Github, 
  Slack, 
  Chrome, 
  Twitter, 
  Instagram, 
  Dribbble, 
  Codepen 
} from 'lucide-react';

const OrbitVisual: React.FC = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center select-none scale-[0.8] sm:scale-100">
      
      {/* Central Glow */}
      <div className="absolute w-[300px] h-[300px] bg-purple-600/20 rounded-full blur-[80px] animate-pulse" />

      {/* Core Center */}
      <div className="relative z-20 flex flex-col items-center justify-center w-32 h-32 rounded-full bg-gradient-to-b from-[#2d1b69] to-[#0f0a1f] border border-white/10 shadow-[0_0_50px_-10px_rgba(108,93,211,0.5)]">
        <span className="text-3xl font-bold text-white tracking-tighter">20k+</span>
        <span className="text-[10px] text-gray-400 font-medium uppercase tracking-widest mt-1">Specialists</span>
      </div>

      {/* Inner Ring */}
      <div className="absolute z-10 w-[240px] h-[240px] rounded-full border border-white/5 animate-orbit-slow">
        <OrbitItem angle={0} size={40}>
          <img src="https://picsum.photos/60/60?random=1" alt="User" className="w-full h-full rounded-full border border-white/20" />
        </OrbitItem>
        <OrbitItem angle={120} size={36}>
          <div className="w-full h-full rounded-full bg-[#1e1e2e] flex items-center justify-center border border-white/10">
            <Figma size={18} className="text-purple-400" />
          </div>
        </OrbitItem>
        <OrbitItem angle={240} size={36}>
          <img src="https://picsum.photos/60/60?random=2" alt="User" className="w-full h-full rounded-full border border-white/20" />
        </OrbitItem>
      </div>

      {/* Middle Ring */}
      <div className="absolute z-10 w-[380px] h-[380px] rounded-full border border-white/5 animate-orbit-reverse-medium">
        <OrbitItem angle={45} size={48}>
          <div className="w-full h-full rounded-full bg-[#1e1e2e] flex items-center justify-center border border-white/10 shadow-lg">
            <Slack size={24} className="text-emerald-400" />
          </div>
        </OrbitItem>
        <OrbitItem angle={135} size={40}>
           <img src="https://picsum.photos/60/60?random=3" alt="User" className="w-full h-full rounded-full border border-white/20" />
        </OrbitItem>
        <OrbitItem angle={225} size={44}>
          <div className="w-full h-full rounded-full bg-[#1e1e2e] flex items-center justify-center border border-white/10 shadow-lg">
            <Github size={22} className="text-white" />
          </div>
        </OrbitItem>
        <OrbitItem angle={315} size={38}>
           <img src="https://picsum.photos/60/60?random=4" alt="User" className="w-full h-full rounded-full border border-white/20" />
        </OrbitItem>
      </div>

      {/* Outer Ring */}
      <div className="absolute z-0 w-[540px] h-[540px] rounded-full border border-white/5 animate-orbit-slow border-dashed">
        <OrbitItem angle={30} size={32}>
           <img src="https://picsum.photos/60/60?random=5" alt="User" className="w-full h-full rounded-full border border-white/20" />
        </OrbitItem>
        <OrbitItem angle={90} size={42}>
          <div className="w-full h-full rounded-full bg-[#1e1e2e] flex items-center justify-center border border-white/10">
            <Chrome size={20} className="text-yellow-400" />
          </div>
        </OrbitItem>
        <OrbitItem angle={150} size={34}>
          <img src="https://picsum.photos/60/60?random=6" alt="User" className="w-full h-full rounded-full border border-white/20" />
        </OrbitItem>
        <OrbitItem angle={210} size={40}>
          <div className="w-full h-full rounded-full bg-[#1e1e2e] flex items-center justify-center border border-white/10">
            <Dribbble size={20} className="text-pink-400" />
          </div>
        </OrbitItem>
        <OrbitItem angle={270} size={36}>
          <img src="https://picsum.photos/60/60?random=7" alt="User" className="w-full h-full rounded-full border border-white/20" />
        </OrbitItem>
        <OrbitItem angle={330} size={44}>
          <div className="w-full h-full rounded-full bg-[#1e1e2e] flex items-center justify-center border border-white/10">
            <Codepen size={22} className="text-blue-400" />
          </div>
        </OrbitItem>
      </div>
      
    </div>
  );
};

interface OrbitItemProps {
  angle: number; // in degrees
  size: number; // in px
  children: React.ReactNode;
}

const OrbitItem: React.FC<OrbitItemProps> = ({ angle, size, children }) => {
  return (
    <div 
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{
        width: size,
        height: size,
        transform: `translate(-50%, -50%) rotate(${angle}deg) translate(50%) rotate(-${angle}deg)`
      }}
    >
      {/* 
        How this works:
        1. Start at center.
        2. Rotate the container coordinate system by 'angle'.
        3. Translate outwards by 50% of the parent container's width (radius).
        4. Counter-rotate by 'angle' to keep the content upright.
        
        Wait, standard CSS transform rotate translate logic is:
        rotate(A) translate(R) rotate(-A)
        
        However, `translate(50%)` in CSS refers to the element's own width if not specified, 
        but here we want the parent's radius.
        
        Let's adjust.
        The wrapper is 100% width/height of parent ring.
        So `translate(50vw)` would be huge.
        We need pixel calculation or use the fact that the parent is a square ring.
        
        Actually, a cleaner way for rings:
        Wrapper div has width/height 100% (the ring size).
        We just rotate the wrapper.
        The child (content) is placed at the right edge (top 50%, right 0? or similar).
      */}
      <div 
        className="animate-spin-reverse relative"
        style={{
             // Using a slightly different technique for stability
             // The parent div is centered.
             // We just position this item wrapper on the ring using trigonometry is hard in pure CSS without calc(sin/cos).
             // But rotate->translate works if the translate is half the ring diameter.
        }}
      >
        {/* Re-thinking implementation to be simpler with Tailwind/Style */}
      </div>
    </div>
  );
};

// Redefining OrbitItem for simplicity and correctness
const OrbitItemFixed: React.FC<OrbitItemProps> = ({ angle, size, children }) => {
    return (
        <div 
            className="absolute top-1/2 left-1/2 flex items-center justify-center"
            style={{
                width: size,
                height: size,
                transform: `rotate(${angle}deg) translate(50%) rotate(-${angle}deg)` 
                // Note: translate(50%) moves it by 50% of the element's own width? No.
                // We need to move it by the RADIUS of the parent ring.
                // The parent ring is a square div.
                // Let's use a wrapper that spans the full diameter.
            }}
        >
             {children}
        </div>
    )
}
// The standard trick for placing items on a circle in CSS:
// Container: width = diameter, height = diameter.
// Item: Absolute centered.
// Transform: rotate(deg) translate(radius) rotate(-deg).
// radius is roughly 50% of the container width.

const OrbitItemFinal: React.FC<OrbitItemProps> = ({ angle, size, children }) => {
    return (
        <div 
            className="absolute top-0 left-0 w-full h-full pointer-events-none"
            style={{ transform: `rotate(${angle}deg)` }}
        >
            <div 
                className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 pointer-events-auto hover:scale-110 transition-transform cursor-pointer"
                style={{ 
                    width: size, 
                    height: size,
                    transform: `translateY(-50%) rotate(-${angle}deg)` // Counter rotate to keep upright
                }}
            >
                {/* 
                   Wait, if I rotate the parent container by angle, 'right-0' is always at the "0 degree" mark relative to that rotation.
                   Then I counter rotate the child. 
                */}
                <div style={{ transform: `rotate(-${angle}deg)` }} className="w-full h-full"> 
                   {/* Actually we need to counter-rotate by the animation angle too if we want them to stay upright while orbit spins? 
                       The parent ring is spinning. 
                       If parent spins, the items spin with it.
                       To keep items upright, they need to counter-spin at same rate.
                       That's handled by 'animate-orbit-reverse-...' on the item itself if needed.
                       For now, let's just let them rotate with the ring or keeping them upright is static relative to ring.
                       
                       If the ring spins, the item position moves.
                       If we want the icon inside to NOT rotate (upside down), we need the icon to spin opposite to the ring.
                   */}
                   <div className="w-full h-full animate-orbit-reverse-slow" style={{ animationDuration: 'inherit' }}>
                       {children}
                   </div>
                </div>
            </div>
        </div>
    )
}

// Updating the main component to use the Final Item logic
const OrbitVisualRefined: React.FC = () => {
    return (
      <div className="relative w-full h-full flex items-center justify-center select-none scale-[0.6] sm:scale-[0.8] md:scale-90 lg:scale-100">
        
        {/* Central Glow */}
        <div className="absolute w-[300px] h-[300px] bg-purple-600/20 rounded-full blur-[80px] animate-pulse" />
  
        {/* Core Center */}
        <div className="relative z-20 flex flex-col items-center justify-center w-32 h-32 rounded-full bg-gradient-to-b from-[#2d1b69] to-[#0f0a1f] border border-white/10 shadow-[0_0_50px_-10px_rgba(108,93,211,0.5)] z-30">
          <span className="text-3xl font-bold text-white tracking-tighter">20k+</span>
          <span className="text-[10px] text-gray-400 font-medium uppercase tracking-widest mt-1">Specialists</span>
        </div>
  
        {/* Inner Ring */}
        <div className="absolute z-10 w-[240px] h-[240px] rounded-full border border-white/5 animate-orbit-slow">
            <OrbitItemWrapper angle={0} size={40}><img src="https://picsum.photos/60/60?random=1" alt="User" className="w-full h-full rounded-full border border-white/20" /></OrbitItemWrapper>
            <OrbitItemWrapper angle={120} size={36}><IconWrapper><Figma size={18} className="text-purple-400" /></IconWrapper></OrbitItemWrapper>
            <OrbitItemWrapper angle={240} size={36}><img src="https://picsum.photos/60/60?random=2" alt="User" className="w-full h-full rounded-full border border-white/20" /></OrbitItemWrapper>
        </div>
  
        {/* Middle Ring */}
        <div className="absolute z-10 w-[380px] h-[380px] rounded-full border border-white/5 animate-orbit-reverse-medium">
            <OrbitItemWrapper angle={45} size={48}><IconWrapper><Slack size={24} className="text-emerald-400" /></IconWrapper></OrbitItemWrapper>
            <OrbitItemWrapper angle={135} size={40}><img src="https://picsum.photos/60/60?random=3" alt="User" className="w-full h-full rounded-full border border-white/20" /></OrbitItemWrapper>
            <OrbitItemWrapper angle={225} size={44}><IconWrapper><Github size={22} className="text-white" /></IconWrapper></OrbitItemWrapper>
            <OrbitItemWrapper angle={315} size={38}><img src="https://picsum.photos/60/60?random=4" alt="User" className="w-full h-full rounded-full border border-white/20" /></OrbitItemWrapper>
        </div>
  
        {/* Outer Ring */}
        <div className="absolute z-0 w-[540px] h-[540px] rounded-full border border-white/5 animate-orbit-slow border-dashed opacity-60">
            <OrbitItemWrapper angle={30} size={32}><img src="https://picsum.photos/60/60?random=5" alt="User" className="w-full h-full rounded-full border border-white/20" /></OrbitItemWrapper>
            <OrbitItemWrapper angle={90} size={42}><IconWrapper><Chrome size={20} className="text-yellow-400" /></IconWrapper></OrbitItemWrapper>
            <OrbitItemWrapper angle={150} size={34}><img src="https://picsum.photos/60/60?random=6" alt="User" className="w-full h-full rounded-full border border-white/20" /></OrbitItemWrapper>
            <OrbitItemWrapper angle={210} size={40}><IconWrapper><Dribbble size={20} className="text-pink-400" /></IconWrapper></OrbitItemWrapper>
            <OrbitItemWrapper angle={270} size={36}><img src="https://picsum.photos/60/60?random=7" alt="User" className="w-full h-full rounded-full border border-white/20" /></OrbitItemWrapper>
            <OrbitItemWrapper angle={330} size={44}><IconWrapper><Codepen size={22} className="text-blue-400" /></IconWrapper></OrbitItemWrapper>
        </div>
        
      </div>
    );
};

const IconWrapper: React.FC<{children: React.ReactNode}> = ({children}) => (
    <div className="w-full h-full rounded-full bg-[#1e1e2e] flex items-center justify-center border border-white/10 shadow-lg backdrop-blur-sm">
        {children}
    </div>
);

const OrbitItemWrapper: React.FC<OrbitItemProps> = ({ angle, size, children }) => {
    return (
        <div 
            className="absolute top-0 left-0 w-full h-full pointer-events-none"
            style={{ transform: `rotate(${angle}deg)` }}
        >
            <div 
                className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/2 pointer-events-auto"
                style={{ width: size, height: size }}
            >
                {/* Counter-rotate the content so it stays upright relative to screen while the parent ring spins?
                    If the ring has 'animate-orbit-slow', it spins. 
                    The children inside also spin.
                    To keep them upright, we need a counter-spin animation on the child content.
                    Since we use Tailwind's arbitrary variants in the parent components (animate-orbit-slow),
                    we should match that speed reversed here.
                 */}
                 <div className="w-full h-full animate-spin-reverse-inherit">
                    {children}
                 </div>
            </div>
        </div>
    )
}

export default OrbitVisualRefined;
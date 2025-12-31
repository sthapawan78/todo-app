
import { useRef } from 'react';
import Draggable from 'react-draggable';

export const Home = () => {
    const nodeRef = useRef(null);
    return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center px-4">
      <div className="container max-w-4xl mx-auto text-center z-10"></div>
        <Draggable nodeRef={nodeRef}>  
          <div ref={nodeRef}>  hello
          </div>
           </Draggable>

    </section>
    );
}
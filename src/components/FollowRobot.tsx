// components/FollowRobot.tsx
'use client';

import { useEffect, useState } from 'react';

type Position = {
    x: number;
    y: number;
};

const FollowRobot = () => {
    const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
    const [angle, setAngle] = useState<number>(0);
    const [isVisible, setIsVisible] = useState<boolean>(false);
    const [previousPosition, setPreviousPosition] = useState<Position>({ x: 0, y: 0 });
    const [blinking, setBlinking] = useState<boolean>(false);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setPreviousPosition(position);
            setPosition({ x: e.clientX, y: e.clientY });

            // Calcular ángulo basado en el movimiento
            const deltaX = e.clientX - previousPosition.x;
            const deltaY = e.clientY - previousPosition.y;
            const newAngle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
            setAngle(newAngle);
        };

        const handleMouseEnter = () => setIsVisible(true);
        const handleMouseLeave = () => setIsVisible(false);

        window.addEventListener('mousemove', handleMouseMove);
        document.body.addEventListener('mouseenter', handleMouseEnter);
        document.body.addEventListener('mouseleave', handleMouseLeave);

        // Animación de parpadeo
        const blinkInterval = setInterval(() => {
            setBlinking(true);
            setTimeout(() => setBlinking(false), 100);
        }, 3000);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.body.removeEventListener('mouseenter', handleMouseEnter);
            document.body.removeEventListener('mouseleave', handleMouseLeave);
            clearInterval(blinkInterval);
        };
    }, [position, previousPosition]);

    if (!isVisible) return null;

    return (
        <div
            className="pointer-events-none fixed z-50 transition-all duration-100 ease-out"
            style={{
                left: `${position.x}px`,
                top: `${position.y}px`,
                transform: `translate(-50%, -50%) rotate(${angle}deg)`,
            }}
        >
            <svg
                width="60"
                height="80"
                viewBox="0 0 60 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Cabeza del robot */}
                <circle cx="30" cy="20" r="15" fill="#4A90E2" />

                {/* Ojos - con animación de parpadeo */}
                <rect
                    x="22"
                    y={blinking ? "18" : "16"}
                    width="2"
                    height={blinking ? "1" : "3"}
                    fill="white"
                />
                <rect
                    x="36"
                    y={blinking ? "18" : "16"}
                    width="2"
                    height={blinking ? "1" : "3"}
                    fill="white"
                />

                {/* Pupilas (siguen el mouse) */}
                <circle cx="23" cy="17" r="1" fill="black" />
                <circle cx="37" cy="17" r="1" fill="black" />

                {/* Boca - sonríe cuando no está parpadeando */}
                <path
                    d={blinking ? "M25 25 Q30 25 35 25" : "M25 25 Q30 28 35 25"}
                    stroke="white"
                    strokeWidth="2"
                    fill="none"
                />

                {/* Cuerpo */}
                <rect x="20" y="35" width="20" height="30" rx="5" fill="#4A90E2" />

                {/* Brazos - se mueven con el ángulo */}
                <rect
                    x="5"
                    y="40"
                    width="15"
                    height="5"
                    rx="2.5"
                    fill="#3A7BC8"
                    transform={`rotate(${-angle / 10} 5 40)`}
                />
                <rect
                    x="40"
                    y="40"
                    width="15"
                    height="5"
                    rx="2.5"
                    fill="#3A7BC8"
                    transform={`rotate(${-angle / 10} 55 40)`}
                />

                {/* Piernas */}
                <rect x="20" y="65" width="8" height="15" rx="3" fill="#3A7BC8" />
                <rect x="32" y="65" width="8" height="15" rx="3" fill="#3A7BC8" />

                {/* Antena */}
                <rect x="29" y="5" width="2" height="10" fill="#FFD700" />
                <circle cx="30" cy="5" r="3" fill="#FF5722" />
            </svg>
        </div>
    );
};

export default FollowRobot;
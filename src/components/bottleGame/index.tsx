import React, { useState } from "react";

type Props = {
    names: string[];
};

const RADIUS = 150;

const BottleGame: React.FC<Props> = ({ names }) => {
    const [rotation, setRotation] = useState(0);
    const [spinning, setSpinning] = useState(false);

    const spin = () => {
        if (spinning) return;

        setSpinning(true);

        const winnerIndex = Math.floor(Math.random() * names.length);
        const anglePerItem = 360 / names.length;

        const targetAngle = 360 * 5 + winnerIndex * anglePerItem;

        setRotation(prev => prev + targetAngle);

        setTimeout(() => {
            setSpinning(false);
        }, 4000);
    };

    return (
        <div style={{ position: "relative", width: 400, height: 400 }}>
            {names.map((name, i) => {
                const angle = (360 / names.length) * i;
                const rad = (angle * Math.PI) / 180;

                const x = 200 + RADIUS * Math.cos(rad);
                const y = 200 + RADIUS * Math.sin(rad);

                return (
                    <div
                        key={i}
                        style={{
                            position: "absolute",
                            left: x,
                            top: y,
                            transform: "translate(-50%, -50%)",
                        }}
                    >
                        {name}
                    </div>
                );
            })}

            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: 120,
                    height: 20,
                    background: "green",
                    transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
                    transformOrigin: "50% 50%",
                    transition: "transform 4s cubic-bezier(0.2,0.8,0.2,1)",
                    borderRadius: 10,
                }}
            />

            <button
                onClick={spin}
                style={{
                    position: "absolute",
                    bottom: -50,
                    left: "50%",
                    transform: "translateX(-50%)",
                }}
            >
                بچرخان
            </button>
        </div>
    );
};
export default BottleGame
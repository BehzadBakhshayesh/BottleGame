import React, { useState } from 'react';
import './style.css';

interface BottleGameProps {
    names: string[];
}

const BottleGame: React.FC<BottleGameProps> = ({ names }) => {
    const [rotation, setRotation] = useState<number>(0);
    const [isSpinning, setIsSpinning] = useState<boolean>(false);
    const [selectedName, setSelectedName] = useState<string | null>(null);

    const numNames = names.length;
    const anglePerName = 360 / numNames;

    const spinBottle = () => {
        if (isSpinning || numNames === 0) return;

        setIsSpinning(true);
        setSelectedName(null);

        const winnerIndex = Math.floor(Math.random() * numNames);
        const targetAngle = winnerIndex * anglePerName;
        const extraSpins = (Math.floor(Math.random() * 4) + 5) * 360;

        const currentMod = rotation % 360;
        const newRotation = rotation - currentMod + extraSpins + targetAngle;

        setRotation(newRotation);

        setTimeout(() => {
            setIsSpinning(false);
            setSelectedName(names[winnerIndex]);
        }, 4000);
    };

    return (
        <div className="bottle-game-container">
            <div className='game-board-container'>
                <div className="game-board">
                    {names.map((name, index) => {
                        const angle = index * anglePerName;
                        return (
                            <div
                                key={index}
                                className="name-tag"
                                style={{
                                    transform: `rotate(${angle}deg) translateY(-140px) rotate(-${angle}deg)`,
                                }}
                            >
                                {name}
                            </div>
                        );
                    })}

                    <div
                        className="bottle"
                        style={{
                            transform: `rotate(${rotation}deg)`,
                        }}
                    >
                        <div className="bottle-top"></div>
                        <div className="bottle-body"></div>
                    </div>
                </div>


                {selectedName && !isSpinning && (
                    <div className="result-text">
                        قرعه به نام: <strong>{selectedName}</strong> افتاد!
                    </div>
                )}
            </div>

            <button
                className="spin-button"
                onClick={spinBottle}
                disabled={isSpinning}
            >
                {isSpinning ? 'در حال چرخش...' : 'بچرخون!'}
            </button>
        </div>
    );
};

export default BottleGame;

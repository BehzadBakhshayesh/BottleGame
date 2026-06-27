import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./style.css";

type BottleGameProps = {
    names: string[];
    onSelect?: (name: string, index: number) => void;
};

const FULL_CIRCLE = 360;
const EXTRA_SPINS = 6;

function BottleGame({ names, onSelect }: BottleGameProps) {



    const [rotation, setRotation] = useState(0);
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [isSpinning, setIsSpinning] = useState(false);

    const animationRef = useRef<number | null>(null);
    const rotationRef = useRef(0);

    const animateWithFriction = ({
        from,
        to,
        duration,
        onUpdate,
        onComplete,
    }: {
        from: number;
        to: number;
        duration: number;
        onUpdate: (value: number) => void;
        onComplete: () => void;
    }) => {
        if (animationRef.current) {
            cancelAnimationFrame(animationRef.current);
        }

        const startTime = performance.now();
        const distance = to - from;

        const easeOutExpo = (t: number) => {
            return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        };

        const tick = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const easedProgress = easeOutExpo(progress);
            const currentValue = from + distance * easedProgress;

            onUpdate(currentValue);

            if (progress < 1) {
                animationRef.current = requestAnimationFrame(tick);
            } else {
                animationRef.current = null;
                onComplete();
            }
        };

        animationRef.current = requestAnimationFrame(tick);
    };

    const spinBottle = () => {
        if (isSpinning || names.length < 2) return;

        setIsSpinning(true);
        setSelectedIndex(null);

        const winnerIndex = Math.floor(Math.random() * names.length);
        const anglePerPerson = FULL_CIRCLE / names.length;
        const targetAngle = winnerIndex * anglePerPerson;

        const currentRotation = rotationRef.current;
        const normalizedCurrent =
            ((currentRotation % FULL_CIRCLE) + FULL_CIRCLE) % FULL_CIRCLE;

        const neededRotation =
            FULL_CIRCLE * EXTRA_SPINS +
            ((targetAngle - normalizedCurrent + FULL_CIRCLE) % FULL_CIRCLE);

        const finalRotation = currentRotation + neededRotation;

        animateWithFriction({
            from: currentRotation,
            to: finalRotation,
            duration: 4200,
            onUpdate: (value) => {
                rotationRef.current = value;
                setRotation(value);
            },
            onComplete: () => {
                rotationRef.current = finalRotation;
                setRotation(finalRotation);
                setSelectedIndex(winnerIndex);
                setIsSpinning(false);
                onSelect?.(names[winnerIndex], winnerIndex);
            },
        });
    };

    useEffect(() => {
        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, []);

    return (
        <div className="bottle-game">
            <div className="bottle-board">
                {names.map((name, index) => {
                    const angle = (FULL_CIRCLE / names.length) * index;
                    const isSelected = selectedIndex === index;

                    return (
                        <div
                            key={`${name}-${index}`}
                            className={`player-name ${isSelected ? "selected" : ""}`}
                            style={
                                {
                                    "--angle": `${angle}deg`,
                                } as CSSProperties
                            }
                        >
                            <span className="player-name-label">{name}</span>
                        </div>
                    );
                })}

                <div className="center-dot" />

                <div
                    className={`bottle ${isSpinning ? "spinning" : ""}`}
                    style={{
                        transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
                    }}
                >
                    <div className="bottle-neck" />
                    <div className="bottle-body" />
                </div>
            </div>

            <button
                className="spin-button"
                onClick={spinBottle}
                disabled={isSpinning || names.length < 2}
            >
                {isSpinning ? "در حال چرخش..." : "بچرخون"}
            </button>

            {selectedIndex !== null && (
                <div className="result">
                    انتخاب شد: <strong>{names[selectedIndex]}</strong>
                </div>
            )}
        </div>
    );
}

export default BottleGame;

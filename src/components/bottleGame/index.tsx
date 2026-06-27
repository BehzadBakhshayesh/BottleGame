import React, { useState } from 'react';

interface BottleGameProps {
    names: string[];
}

const BottleGame: React.FC<BottleGameProps> = ({ names }) => {
    const [rotation, setRotation] = useState<number>(0);
    const [isSpinning, setIsSpinning] = useState<boolean>(false);
    const [selectedName, setSelectedName] = useState<string | null>(null);

    const numNames = names.length;
    // زاویه بین هر اسم
    const anglePerName = 360 / numNames;

    const spinBottle = () => {
        if (isSpinning || numNames === 0) return;

        setIsSpinning(true);
        setSelectedName(null);

        // انتخاب تصادفی یک فرد
        const winnerIndex = Math.floor(Math.random() * numNames);

        // زاویه‌ای که بطری باید روی آن بایستد
        const targetAngle = winnerIndex * anglePerName;

        // اضافه کردن چرخش‌های اضافی برای افکت انیمیشن (مثلاً بین 5 تا 8 دور کامل)
        const extraSpins = (Math.floor(Math.random() * 4) + 5) * 360;

        // محاسبه چرخش جدید نسبت به چرخش فعلی تا بطری به عقب برنگردد
        const currentMod = rotation % 360;
        const newRotation = rotation - currentMod + extraSpins + targetAngle;

        setRotation(newRotation);

        // مدت زمان انیمیشن ۴ ثانیه است، پس از آن نام فرد انتخاب شده را نمایش می‌دهیم
        setTimeout(() => {
            setIsSpinning(false);
            setSelectedName(names[winnerIndex]);
        }, 4000);
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>بطری بازی</h2>

            <div style={styles.gameBoard}>
                {/* چیدن اسامی به صورت دایره‌ای */}
                {names.map((name, index) => {
                    const angle = index * anglePerName;
                    return (
                        <div
                            key={index}
                            style={{
                                ...styles.nameTag,
                                transform: `rotate(${angle}deg) translateY(-140px) rotate(-${angle}deg)`,
                            }}
                        >
                            {name}
                        </div>
                    );
                })}

                {/* بطری */}
                <div
                    style={{
                        ...styles.bottle,
                        transform: `rotate(${rotation}deg)`,
                    }}
                >
                    <div style={styles.bottleTop}></div>
                    <div style={styles.bottleBody}></div>
                </div>
            </div>

            <button
                onClick={spinBottle}
                disabled={isSpinning}
                style={{
                    ...styles.button,
                    opacity: isSpinning ? 0.5 : 1,
                    cursor: isSpinning ? 'not-allowed' : 'pointer',
                }}
            >
                {isSpinning ? 'در حال چرخش...' : 'بچرخون!'}
            </button>

            {selectedName && !isSpinning && (
                <div style={styles.result}>
                    قرعه به نام: <strong>{selectedName}</strong> افتاد!
                </div>
            )}
        </div>
    );
};

// استایل‌ها به صورت Inline برای راحتی استفاده در هر پروژه‌ای
const styles: { [key: string]: React.CSSProperties } = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'tahoma, sans-serif',
        padding: '20px',
    },
    title: {
        marginBottom: '30px',
    },
    gameBoard: {
        position: 'relative',
        width: '350px',
        height: '350px',
        borderRadius: '50%',
        border: '2px dashed #ccc',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '30px',
    },
    nameTag: {
        position: 'absolute',
        fontWeight: 'bold',
        textAlign: 'center',
        width: '80px',
    },
    bottle: {
        position: 'absolute',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        // انیمیشن با منحنی اصطکاک (شروع سریع و پایان بسیار نرم)
        transition: 'transform 4s cubic-bezier(0.1, 0.8, 0.1, 1)',
    },
    bottleTop: {
        width: '10px',
        height: '40px',
        backgroundColor: '#2e7d32',
        borderTopLeftRadius: '5px',
        borderTopRightRadius: '5px',
    },
    bottleBody: {
        width: '40px',
        height: '100px',
        backgroundColor: '#4caf50',
        borderRadius: '10px',
        boxShadow: 'inset -5px 0 10px rgba(0,0,0,0.2)',
    },
    button: {
        padding: '10px 30px',
        fontSize: '18px',
        backgroundColor: '#007bff',
        color: '#fff',
        border: 'none',
        borderRadius: '5px',
        marginBottom: '20px',
    },
    result: {
        fontSize: '20px',
        color: '#d32f2f',
        animation: 'fadeIn 0.5s',
    }
};

export default BottleGame;

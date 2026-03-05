import React, { useEffect, useState } from "react";


export default function RandomColor() {

    const [typeOfColor, setTypeOfColor] = useState('hex');
    const [color, setColor] = useState("#000000");


    function randomColorUtility(length) {
        return Math.floor(Math.random() * length)
    }

    function handleCreateRandomHexColor() {
        const hex = [1, 2, 3, 4, 5, 6, 7, 8, 9, 'A', 'B', 'C', 'D', 'E', 'F'];
        let hexColor = '#';
        for (let i = 0; i < 6; i++) {
            hexColor += hex[randomColorUtility(hex.length)]

        }
        setColor(hexColor);
    }

    function handleCreateRandomrgbColor() {
        const r = randomColorUtility(256);
        const g = randomColorUtility(256);
        const b = randomColorUtility(256);
        setColor(`rgb(${r},${g},${b})`);
    }


    useEffect(() => {
        if (typeOfColor === 'rgb') handleCreateRandomrgbColor()
        else handleCreateRandomHexColor()
    }, [typeOfColor])


    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            background: color,

        }}>
            <button onClick={() => setTypeOfColor('hex')}>Create HEX color</button>
            <button onClick={() => setTypeOfColor('rgb')}>Create RGB color</button>
            <button onClick={typeOfColor === 'hex' ? handleCreateRandomHexColor : handleCreateRandomrgbColor}>Generate Random color</button>
            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection:"column",
                    height: "80vh",
                    color: "white",
                    fontSize: "40px",
                    textAlign: "center"
                }}
            >
                <h1>The type of color is -- {typeOfColor}</h1> 
                <h2>The color is -- {color}</h2>
            </div>

        </div>
    );
}
import React, { useEffect, useRef, useState } from "react";
import "./HandwritingPractice.css";

const CANVAS_WIDTH = 640;
const CANVAS_HEIGHT = 320;
const FONT_FAMILY = '"Noto Sans SC", "Microsoft YaHei", sans-serif';

const getCanvasPoint = (event, canvas) => {
    const bounds = canvas.getBoundingClientRect();
    return {
        x: ((event.clientX - bounds.left) / bounds.width) * CANVAS_WIDTH,
        y: ((event.clientY - bounds.top) / bounds.height) * CANVAS_HEIGHT,
    };
};

const drawTarget = (context, target, color) => {
    const fontSize = Math.min(190, 280 / target.length);
    context.font = `500 ${fontSize}px ${FONT_FAMILY}`;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = color;
    context.fillText(target, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, CANVAS_WIDTH - 48);
};

const checkWriting = (canvas, target) => {
    const writing = canvas.getContext("2d").getImageData(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT).data;
    const targetCanvas = document.createElement("canvas");
    targetCanvas.width = CANVAS_WIDTH;
    targetCanvas.height = CANVAS_HEIGHT;
    const targetContext = targetCanvas.getContext("2d");
    drawTarget(targetContext, target, "#000");
    const targetPixels = targetContext.getImageData(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT).data;

    const getInkBounds = (pixels) => {
        let left = CANVAS_WIDTH;
        let top = CANVAS_HEIGHT;
        let right = -1;
        let bottom = -1;
        let inkPixelCount = 0;

        for (let y = 0; y < CANVAS_HEIGHT; y += 1) {
            for (let x = 0; x < CANVAS_WIDTH; x += 1) {
                if (pixels[(y * CANVAS_WIDTH + x) * 4 + 3] > 80) {
                    inkPixelCount += 1;
                    left = Math.min(left, x);
                    top = Math.min(top, y);
                    right = Math.max(right, x);
                    bottom = Math.max(bottom, y);
                }
            }
        }

        return inkPixelCount >= 80 ? { left, top, right, bottom } : null;
    };

    const normalizeInk = (pixels, bounds) => {
        const gridSize = 32;
        const grid = new Uint8Array(gridSize * gridSize);
        const width = bounds.right - bounds.left + 1;
        const height = bounds.bottom - bounds.top + 1;
        const scale = Math.min(gridSize / width, gridSize / height);
        const renderedWidth = width * scale;
        const renderedHeight = height * scale;
        const offsetX = (gridSize - renderedWidth) / 2;
        const offsetY = (gridSize - renderedHeight) / 2;

        for (let y = bounds.top; y <= bounds.bottom; y += 2) {
            for (let x = bounds.left; x <= bounds.right; x += 2) {
                if (pixels[(y * CANVAS_WIDTH + x) * 4 + 3] > 80) {
                    const gridX = Math.floor((x - bounds.left) * scale + offsetX);
                    const gridY = Math.floor((y - bounds.top) * scale + offsetY);
                    if (gridX >= 0 && gridX < gridSize && gridY >= 0 && gridY < gridSize) {
                        grid[gridY * gridSize + gridX] = 1;
                    }
                }
            }
        }

        return grid;
    };

    const writingBounds = getInkBounds(writing);
    const targetBounds = getInkBounds(targetPixels);
    if (!writingBounds || !targetBounds) return false;

    const writingGrid = normalizeInk(writing, writingBounds);
    const targetGrid = normalizeInk(targetPixels, targetBounds);
    let intersection = 0;
    let writingInkCount = 0;
    let targetInkCount = 0;

    for (let index = 0; index < writingGrid.length; index += 1) {
        if (writingGrid[index]) writingInkCount += 1;
        if (targetGrid[index]) targetInkCount += 1;
        if (writingGrid[index] && targetGrid[index]) intersection += 1;
    }

    const union = writingInkCount + targetInkCount - intersection;
    const iou = union ? intersection / union : 0;
    const targetRecall = targetInkCount ? intersection / targetInkCount : 0;
    const writingPrecision = writingInkCount ? intersection / writingInkCount : 0;

    return iou >= 0.28 && targetRecall >= 0.42 && writingPrecision >= 0.38;
};

const HandwritingPractice = ({ vocabulary }) => {
    const canvasRef = useRef(null);
    const isDrawingRef = useRef(false);
    const [orderedVocabulary, setOrderedVocabulary] = useState(vocabulary);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [feedback, setFeedback] = useState("");
    const [showGuide, setShowGuide] = useState(true);
    const currentWord = orderedVocabulary[currentIndex];
    const target = currentWord.firstLang;

    useEffect(() => {
        setOrderedVocabulary(vocabulary);
        setCurrentIndex(0);
    }, [vocabulary]);

    useEffect(() => {
        const context = canvasRef.current.getContext("2d");
        context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        setFeedback("");
    }, [currentIndex]);

    const startDrawing = (event) => {
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");
        const point = getCanvasPoint(event, canvas);
        canvas.setPointerCapture(event.pointerId);
        context.beginPath();
        context.moveTo(point.x, point.y);
        context.lineCap = "round";
        context.lineJoin = "round";
        context.lineWidth = 9;
        context.strokeStyle = "#183e4c";
        isDrawingRef.current = true;
        setFeedback("");
    };

    const draw = (event) => {
        if (!isDrawingRef.current) return;
        const point = getCanvasPoint(event, canvasRef.current);
        const context = canvasRef.current.getContext("2d");
        context.lineTo(point.x, point.y);
        context.stroke();
    };

    const stopDrawing = () => {
        isDrawingRef.current = false;
    };

    const clearWriting = () => {
        const context = canvasRef.current.getContext("2d");
        context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        setFeedback("");
    };

    const handleCheck = () => {
        if (checkWriting(canvasRef.current, target)) {
            setFeedback(`Looks good! The character is ${target}.`);
        } else {
            setFeedback("Not quite yet. Try following more of the character guide.");
        }
    };

    const handleNext = () => {
        setCurrentIndex((index) => (index + 1) % orderedVocabulary.length);
    };

    const handleShuffle = () => {
        setOrderedVocabulary((words) => {
            const shuffledWords = [...words];
            for (let index = shuffledWords.length - 1; index > 0; index -= 1) {
                const randomIndex = Math.floor(Math.random() * (index + 1));
                [shuffledWords[index], shuffledWords[randomIndex]] = [
                    shuffledWords[randomIndex],
                    shuffledWords[index],
                ];
            }
            return shuffledWords;
        });
        setCurrentIndex(0);
    };

    return (
        <section className="handwriting-practice" aria-labelledby="handwriting-title">
            <h1 id="handwriting-title">Write the Chinese</h1>
            <p className="handwriting-prompt">
                Write the character for <strong>{currentWord.secondLang}</strong>
            </p>
            <div className="handwriting-main">
                <div className="handwriting-guide-panel">
                    <span
                        className="handwriting-pinyin"
                        aria-hidden={showGuide ? "false" : "true"}
                    >
                        {showGuide ? currentWord.pinyin : ""}
                    </span>
                    <div
                        className="handwriting-hint"
                        aria-label={`Hint: ${target}`}
                        aria-hidden={showGuide ? "false" : "true"}
                    >
                        {showGuide ? target : ""}
                    </div>
                    <button
                        type="button"
                        className="handwriting-guide-button"
                        aria-pressed={showGuide}
                        onClick={() => setShowGuide((visible) => !visible)}
                    >
                        {showGuide ? "Hide guide" : "Show guide"}
                    </button>
                </div>
                <div className="handwriting-canvas">
                    <canvas
                        ref={canvasRef}
                        className="handwriting-drawing"
                        width={CANVAS_WIDTH}
                        height={CANVAS_HEIGHT}
                        aria-label="Drawing area. Write the Chinese character."
                        onPointerDown={startDrawing}
                        onPointerMove={draw}
                        onPointerUp={stopDrawing}
                        onPointerCancel={stopDrawing}
                    />
                </div>
            </div>
            <p className="handwriting-instructions">Use the hint, then check your writing.</p>
            <div className="handwriting-controls">
                <button type="button" onClick={clearWriting}>Clear</button>
                <button type="button" onClick={handleCheck}>Check</button>
                <button type="button" onClick={handleNext}>Next word</button>
                <button type="button" onClick={handleShuffle}>Shuffle words</button>
            </div>
            <p className="handwriting-feedback" aria-live="polite">{feedback}</p>
        </section>
    );
};

export default HandwritingPractice;

"use client";

import { useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";

type StudioFlavour = { theme: string; shortName: string; name: string };

const wells = Array.from({ length: 16 }, (_, index) => index);
const initialRotation = { x: 53, z: -27 };

function WaffleLayer({ position, topped = false }: { position: string; topped?: boolean }) {
  return (
    <div className={`waffle-layer waffle-layer-${position}`}>
      <div className="waffle-base" />
      <div className="waffle-side waffle-side-front" />
      <div className="waffle-side waffle-side-back" />
      <div className="waffle-side waffle-side-left" />
      <div className="waffle-side waffle-side-right" />
      <div className="waffle-face">
        {wells.map((well) => <span className="waffle-well" key={well} />)}
      </div>
      {topped && (
        <>
          <div className="waffle-drizzle">
            <i /><i /><i />
          </div>
          <div className="waffle-topping waffle-topping-one" />
          <div className="waffle-topping waffle-topping-two" />
          <div className="waffle-topping waffle-topping-three" />
        </>
      )}
    </div>
  );
}

function WaffleModel() {
  const model = useRef<HTMLDivElement>(null);
  const rotation = useRef(initialRotation);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);

  function rotate(x: number, z: number) {
    rotation.current = { x: Math.max(-12, Math.min(86, x)), z };
    model.current?.style.setProperty("--turn-x", `${rotation.current.x}deg`);
    model.current?.style.setProperty("--turn-z", `${rotation.current.z}deg`);
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    event.currentTarget.dataset.dragging = "true";
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const point = drag.current;
    if (point?.id !== event.pointerId) return;
    rotate(
      rotation.current.x - (event.clientY - point.y) * 0.45,
      rotation.current.z + (event.clientX - point.x) * 0.75,
    );
    drag.current = { id: point.id, x: event.clientX, y: event.clientY };
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    delete event.currentTarget.dataset.dragging;
  }

  function rotateWithKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    const { x, z } = rotation.current;
    switch (event.key) {
      case "ArrowLeft": rotate(x, z - 20); break;
      case "ArrowRight": rotate(x, z + 20); break;
      case "ArrowUp": rotate(x - 10, z); break;
      case "ArrowDown": rotate(x + 10, z); break;
      case "Home": rotate(initialRotation.x, initialRotation.z); break;
      default: return;
    }
    event.preventDefault();
  }

  return (
    <>
      <div
        className="waffle-orbit"
        role="group"
        tabIndex={0}
        aria-label="Rotate the 3D waffle"
        aria-describedby="waffle-orbit-help"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onLostPointerCapture={finishDrag}
        onKeyDown={rotateWithKeyboard}
      >
        <div className="waffle-orbit-guide" aria-hidden="true" />
        <div className="waffle-shadow" aria-hidden="true" />
        <div className="waffle-model" ref={model} aria-hidden="true">
          <WaffleLayer position="bottom" />
          <WaffleLayer position="middle" />
          <WaffleLayer position="top" topped />
        </div>
      </div>
      <div className="orbit-toolbar">
        <p id="waffle-orbit-help">Drag or use the arrow keys</p>
        <button
          type="button"
          className="orbit-reset"
          onClick={() => rotate(initialRotation.x, initialRotation.z)}
          aria-label="Reset waffle rotation"
          title="Reset view"
        >
          ↺
        </button>
      </div>
    </>
  );
}

export function WaffleVisual({
  flavours,
  onOrder,
}: {
  flavours: readonly StudioFlavour[];
  onOrder: (flavour: string) => void;
}) {
  const [showModel, setShowModel] = useState(false);
  const [preview, setPreview] = useState(flavours[0]);

  return (
    <div className="hero-visual">
      <button
        type="button"
        className="studio-toggle"
        aria-expanded={showModel}
        aria-controls={showModel ? "waffle-studio" : undefined}
        onClick={() => setShowModel(!showModel)}
      >
        <span aria-hidden="true">{showModel ? "←" : "⟲"}</span>
        {showModel ? "See waffle photo" : "Spin a waffle in 3D"}
      </button>
      <div className={`hero-photo-wrap hero-display${showModel ? " hero-display-model" : ""}`}>
        <img
          className="hero-photo"
          src="https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=1600&q=90"
          alt="A stack of golden waffles topped with fresh fruit"
          fetchPriority="high"
        />
        {showModel && (
          <div className="waffle-studio" id="waffle-studio" data-flavour={preview.theme}>
            <p className="studio-kicker"><span>✳</span> THE WAFFLE STUDIO</p>
            <WaffleModel />
            <div className="studio-footer">
              <div className="studio-flavours" role="group" aria-label="Preview a flavour">
                {flavours.map((item) => (
                  <button
                    className="studio-flavour"
                    type="button"
                    key={item.theme}
                    aria-pressed={item.theme === preview.theme}
                    onClick={() => setPreview(item)}
                  >
                    <span className={`flavour-swatch flavour-swatch-${item.theme}`} aria-hidden="true" />
                    {item.shortName}
                  </button>
                ))}
              </div>
              <a className="studio-order" href="#order" onClick={() => onOrder(preview.name)}>
                Order {preview.name} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        )}
        {showModel ? null : (
          <div className="photo-label">
            <span>THE HOUSE SPECIAL</span>
            <strong>Made to make<br />your day sweeter.</strong>
            <a href="#menu" aria-label="Discover the menu">↗</a>
          </div>
        )}
      </div>
      <span className="hero-doodle doodle-one" aria-hidden="true">✳</span>
      <span className="hero-doodle doodle-two" aria-hidden="true">✦</span>
    </div>
  );
}

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Rect, Tree, Van, Panel, Dot } from "./shapes";
import Sprite from "./sprite";
import { trafficVehicles } from "../../configs/images";
import { stepDrive } from "../../lib/driving";
export default function DeliveryScene({ simulation, keys, paused, onUpdate }) {
  const player = useRef();
  const road = useRef();
  const cars = useRef([]);
  const scenery = useRef();
  const exhaust = useRef();
  const timer = useRef(0);
  useFrame((_, delta) => {
    const s = simulation.current;
    if (!paused) stepDrive(s, keys.current, delta);
    player.current.position.x = s.x;
    player.current.rotation.z =
      keys.current.a || keys.current.arrowleft
        ? 0.08
        : keys.current.d || keys.current.arrowright
          ? -0.08
          : 0;
    player.current.visible =
      s.cooldown <= 0 || Math.floor(s.cooldown * 14) % 2 === 0;
    exhaust.current.visible = s.boost;
    road.current.position.y = -s.scroll;
    scenery.current.position.y = -s.scroll;
    cars.current.forEach((car, i) => {
      car.position.set(s.traffic[i].x, s.traffic[i].y, 3);
    });
    timer.current += delta;
    if (timer.current > 0.1) {
      timer.current = 0;
      onUpdate({ ...s });
    }
  });
  return (
    <>
      <Rect w={24} h={16} color="#acc59b" />
      <Rect w={8.7} h={12} z={0.1} color="#e6d8b1" />
      <Rect w={7.9} h={12} z={0.2} color="#3c5556" />
      {[-3.8, 3.8].map((x) => (
        <Rect key={x} x={x} w={0.07} h={12} z={0.3} color="#e5d8b3" />
      ))}
      <group ref={road}>
        {[-1.25, 1.25].flatMap((x) =>
          Array.from({ length: 6 }, (_, i) => (
            <Rect
              key={`${x}-${i}`}
              x={x}
              y={-5 + i * 3}
              w={0.09}
              h={1.4}
              z={0.3}
              color="#b1c4b6"
            />
          )),
        )}
      </group>
      <group ref={scenery}>
        {[-4.25, 4.25].flatMap((x) =>
          Array.from({ length: 14 }, (_, i) => (
            <Rect
              key={`paving-${x}-${i}`}
              x={x}
              y={-7 + i}
              z={0.4}
              w={0.45}
              h={0.85}
              color={i % 2 ? "#d7c39d" : "#ead9b7"}
            />
          )),
        )}
        {Array.from({ length: 5 }, (_, i) => (
          <group key={i}>
            <Tree x={-5.3} y={-5 + i * 3.5} />
            <Tree x={5.2} y={-3 + i * 3.5} />
            {i % 2 === 0 && (
              <group>
                <Panel x={-7} y={-4 + i * 3.5} w={2.1} h={2.5} color="#f5d8a4">
                  <Rect y={0.65} z={0.1} w={2.3} h={1.2} color="#b76542" />
                  <Rect y={0.65} z={0.2} w={0.1} h={1.2} color="#e49b68" />
                  <Rect
                    x={-0.55}
                    y={-0.5}
                    z={0.1}
                    w={0.45}
                    h={0.6}
                    color="#6faaa5"
                  />
                  <Rect
                    x={0.55}
                    y={-0.5}
                    z={0.1}
                    w={0.45}
                    h={0.6}
                    color="#6faaa5"
                  />
                </Panel>
                <Panel x={7} y={-2 + i * 3.5} w={2.2} h={2} color="#e7ddbb">
                  <Rect y={0.45} z={0.1} w={2.4} h={1.2} color="#7d9d87" />
                  <Rect y={0.45} z={0.2} w={2.4} h={0.1} color="#b4c7a5" />
                  <Rect y={-0.65} z={0.1} w={0.5} h={0.65} color="#9a7450" />
                </Panel>
                <group position={[4.7, -4 + i * 3.5, 2]}>
                  <Rect w={0.12} h={0.9} color="#687468" />
                  <Dot y={0.4} z={0.1} r={0.2} color="#fff0b3" />
                </group>
              </group>
            )}
          </group>
        ))}
      </group>
      {trafficVehicles.map((asset, i) => (
        <group
          ref={(node) => {
            cars.current[i] = node;
          }}
          key={i}
        >
          <Sprite
            asset={asset}
            height={asset.height ?? 2.1}
            rotation={[0, 0, asset.rotation ?? Math.PI]}
          />
        </group>
      ))}
      <group ref={player} position={[0, -2.8, 4]}>
        <group ref={exhaust}>
          <Rect y={-1.25} z={-0.2} w={0.55} h={0.65} color="#f6c060" />
          <Rect y={-1.1} z={-0.1} w={0.3} h={0.5} color="#fff0ac" />
        </group>
        <Van />
      </group>
    </>
  );
}

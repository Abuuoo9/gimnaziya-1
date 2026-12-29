import { Canvas, useThree, useFrame } from "@react-three/fiber";
import { useState, useEffect, useRef } from "react";
import { OrbitControls } from "@react-three/drei";
import { Vector3 } from "three";

function Furniture() {
  return (
    <group>
      {/* Диван */}
      <mesh position={[0, 0.55, 1]}>
        <boxGeometry args={[2, 0.8, 0.9]} />
        <meshStandardMaterial color="#777b80" />
      </mesh>

      {/* Спинка дивана */}
      <mesh position={[0, 0.95, 1.4]}>
        <boxGeometry args={[2, 0.8, 0.15]} />
        <meshStandardMaterial color="#62666b" />
      </mesh>

      {/* Стол */}
      <mesh position={[1.5, 0.45, -0.5]}>
        <boxGeometry args={[1.2, 0.12, 0.8]} />
        <meshStandardMaterial color="#8b6040" />
      </mesh>

      {/* Кровать */}
      <mesh position={[-1.7, 0.35, -1]}>
        <boxGeometry args={[1.5, 0.5, 2]} />
        <meshStandardMaterial color="#d5d0c8" />
      </mesh>

      {/* Шкаф */}
      <mesh position={[2.2, 1, -1.7]}>
        <boxGeometry args={[1, 2, 0.5]} />
        <meshStandardMaterial color="#9b7657" />
      </mesh>

      {/* Телевизор */}
      <mesh position={[0, 1.5, -2.35]}>
        <boxGeometry args={[1.5, 0.8, 0.08]} />
        <meshStandardMaterial color="#17191d" />
      </mesh>
    </group>
  );
}

function Room({ type }) {
  const roomColors = {
    1: "#d8c4a8",
    2: "#c9b18b",
    3: "#b9c5b5",
  };

  return (
    <group>
      {/* Пол */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[6, 0.15, 5]} />
        <meshStandardMaterial color={roomColors[type]} />
      </mesh>

      {/* Задняя стена */}
      <mesh position={[0, 1.5, -2.5]}>
        <boxGeometry args={[6, 3, 0.15]} />
        <meshStandardMaterial color="#eee9df" />
      </mesh>

      {/* Левая стена */}
      <mesh position={[-3, 1.5, 0]}>
        <boxGeometry args={[0.15, 3, 5]} />
        <meshStandardMaterial color="#eee9df" />
      </mesh>

      {/* Дополнительная перегородка для 2 и 3 комнат */}
      {type >= 2 && (
        <mesh position={[0.8, 1.5, 0]}>
          <boxGeometry args={[0.12, 3, 3]} />
          <meshStandardMaterial color="#ddd6ca" />
        </mesh>
      )}

      {/* Ещё одна перегородка для 3 комнат */}
      {type === 3 && (
        <mesh position={[-1.2, 1.5, -1]}>
          <boxGeometry args={[2, 3, 0.12]} />
          <meshStandardMaterial color="#ddd6ca" />
        </mesh>
      )}

      <Furniture />
    </group>
  );
}



function CameraFocus({ selectedRoom }) {
  const { camera, controls } = useThree();

  const views = {
    living: {
      position: [7, 5, 7],
      target: [0, 0.5, 1]
    },
    bedroom: {
      position: [-6, 4, 5],
      target: [-1.7, 0.5, -1]
    },
    kitchen: {
      position: [6, 4, -6],
      target: [1, 0.5, -0.5]
    },
    bathroom: {
      position: [-6, 4, -6],
      target: [-2, 0.5, 1]
    }
  };

  const [animating, setAnimating] = useState(false);

  const desiredPosition = useRef(new Vector3(7, 5, 7));
  const desiredTarget = useRef(new Vector3(0, 0.5, 1));

  useEffect(() => {
    const view = views[selectedRoom];

    desiredPosition.current.set(...view.position);
    desiredTarget.current.set(...view.target);

    setAnimating(true);
  }, [selectedRoom]);

  useFrame((_, delta) => {
    if (!animating || !controls) return;

    camera.position.lerp(
      desiredPosition.current,
      1 - Math.exp(-4 * delta)
    );

    controls.target.lerp(
      desiredTarget.current,
      1 - Math.exp(-4 * delta)
    );

    controls.update();

    const distance = camera.position.distanceTo(
      desiredPosition.current
    );

    if (distance < 0.03) {
      camera.position.copy(desiredPosition.current);
      controls.target.copy(desiredTarget.current);
      controls.update();
      setAnimating(false);
    }
  });

  return null;
}



export default function Apartment3D() {
  const [type, setType] = useState(2);
  const [selectedRoom, setSelectedRoom] = useState("living");

  const roomData = {
    living: {
      name: "Гостиная",
      area: "20 м²",
      description: "Просторная зона отдыха для всей семьи."
    },
    bedroom: {
      name: "Спальня",
      area: "15 м²",
      description: "Уютное помещение для комфортного отдыха."
    },
    kitchen: {
      name: "Кухня",
      area: "10 м²",
      description: "Функциональная зона для приготовления пищи."
    },
    bathroom: {
      name: "Ванная",
      area: "5 м²",
      description: "Компактная ванная комната."
    }
  };

  const currentRoom = roomData[selectedRoom];

  return (
    <div style={{ width: "100%" }}>

      {/* Выбор планировки */}
      <div style={{
        display: "flex",
        gap: "12px",
        justifyContent: "center",
        flexWrap: "wrap",
        marginBottom: "20px"
      }}>
        {[1, 2, 3].map((item) => (
          <button
            key={item}
            onClick={() => setType(item)}
            style={{
              padding: "12px 22px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              background: type === item ? "#a67c52" : "#e8e4dd",
              color: type === item ? "white" : "#333"
            }}
          >
            {item}-комнатная
          </button>
        ))}
      </div>

      {/* 3D-модель */}
      <div style={{ width: "100%", height: "560px" }}>
        <Canvas camera={{ position: [7, 5, 7], fov: 40 }}>
          <color attach="background" args={["#e9e7e2"]} />
          <ambientLight intensity={1.5} />
          <directionalLight position={[5, 8, 5]} intensity={2} />
          <Room type={type} />
          <OrbitControls makeDefault />
<CameraFocus selectedRoom={selectedRoom} />
        </Canvas>
      </div>

      {/* Выбор комнаты */}
      <div style={{
        display: "flex",
        gap: "10px",
        flexWrap: "wrap",
        marginTop: "25px"
      }}>
        {Object.entries(roomData).map(([key, room]) => (
          <button
            key={key}
            onClick={() => setSelectedRoom(key)}
            style={{
              padding: "12px 18px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              background: selectedRoom === key ? "#203d31" : "#e8e4dd",
              color: selectedRoom === key ? "white" : "#333"
            }}
          >
            {room.name}
          </button>
        ))}
      </div>

      {/* Информация о комнате */}
      <div style={{
        marginTop: "20px",
        padding: "25px",
        background: "#f0eee8",
        borderRadius: "8px"
      }}>
        <h3>{currentRoom.name}</h3>
        <p>Площадь: {currentRoom.area}</p>
        <p>{currentRoom.description}</p>
      </div>

    </div>
  );
}

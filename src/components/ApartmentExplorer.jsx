import { Link } from "react-router-dom";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import "./ApartmentExplorer.css";

const buildings = [
  {
    number: 1,
    image: "/images/building-1.png",
    name: "Корпус №1",
  },
  {
    number: 2,
    image: "/images/building-2.png",
    name: "Корпус №2",
  },
  {
    number: 3,
    image: "/images/building-3.png",
    name: "Корпус №3",
  },
];

export default function ApartmentExplorer() {
  const [stage, setStage] = useState("overview");
  const [building, setBuilding] = useState(null);
  const [floor, setFloor] = useState(null);
  const [apartment, setApartment] = useState(null);
  const [hovered, setHovered] = useState(null);

  const goBack = () => {
    if (stage === "apartment") {
      setStage("floor");
      setApartment(null);
    } else if (stage === "floor") {
      setStage("building");
      setFloor(null);
    } else if (stage === "building") {
      setStage("overview");
      setBuilding(null);
    }
  };

  const selectBuilding = (number) => {
    setBuilding(number);
    setStage("building");
  };

  const selectFloor = (number) => {
    setFloor(number);
    setStage("floor");
  };

  const currentBuilding = buildings.find(
    (item) => item.number === building
  );

  return (
    <section className="apartment-explorer" id="masterplan">

      <div className="explorer-header">
        {stage !== "overview" && (
          <button className="explorer-back" onClick={goBack}>
            <ArrowLeft size={18} />
            Назад
          </button>
        )}

        <div>
          <p>GIMNAZIYA 1 / ВЫБОР КВАРТИРЫ</p>
          <h2>
            {stage === "overview" && "Выберите корпус"}
            {stage === "building" && currentBuilding?.name}
            {stage === "floor" && `Этаж ${floor}`}
            {stage === "apartment" && `Квартира ${apartment}`}
          </h2>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={stage}
          className="explorer-view"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6 }}
        >

        {stage === "overview" && (
          <div className="overview-layout">

            <div className="masterplan-image">
              <img
                src="/images/masterplan.jpeg"
                alt="Генеральный план жилого комплекса"
              />

              <button
                className={`building-hotspot hotspot-1 ${hovered === 1 ? "active" : ""}`}
                onMouseEnter={() => setHovered(1)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => selectBuilding(1)}
              >
                <span>КОРПУС 1</span>
              </button>

              <button
                className={`building-hotspot hotspot-2 ${hovered === 2 ? "active" : ""}`}
                onMouseEnter={() => setHovered(2)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => selectBuilding(2)}
              >
                <span>КОРПУС 2</span>
              </button>

              <button
                className={`building-hotspot hotspot-3 ${hovered === 3 ? "active" : ""}`}
                onMouseEnter={() => setHovered(3)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => selectBuilding(3)}
              >
                <span>КОРПУС 3</span>
              </button>
            </div>

            <div className="overview-information">
              <span className="overview-label">
                GIMNAZIYA 1 / MASTERPLAN
              </span>

              <h3>Ваше новое пространство для жизни.</h3>

              <p>
                Выберите жилой корпус, чтобы посмотреть доступные
                этажи и подобрать подходящую квартиру.
              </p>

              <div className="overview-stats">
                <div>
                  <strong>03</strong>
                  <span>Жилых корпуса</span>
                </div>
                <div>
                  <strong>12</strong>
                  <span>Этажей в корпусе</span>
                </div>
                <div>
                  <strong>01</strong>
                  <span>Общая территория</span>
                </div>
              </div>

              <div className="overview-building-list">
                <span>ВЫБЕРИТЕ КОРПУС</span>

                {buildings.map((item) => (
                  <button
                    key={item.number}
                    onMouseEnter={() => setHovered(item.number)}
                    onMouseLeave={() => setHovered(null)}
                    onClick={() => selectBuilding(item.number)}
                    className={hovered === item.number ? "active" : ""}
                  >
                    <span>Корпус №{item.number}</span>
                    <span>↗</span>
                  </button>
                ))}
              </div>
            </div>

          </div>
        )}

          
        {stage === "building" && currentBuilding && (
          <div className="building-layout">

            <div className="building-photo">
              <img
                src={currentBuilding.image}
                alt={currentBuilding.name}
              />
            </div>

            <div className="building-details">
              <p className="building-label">GIMNAZIYA 1 / КОРПУС</p>

              <h3>{currentBuilding.name}</h3>

              <p className="building-description">
                Выберите этаж, чтобы посмотреть доступные квартиры
                и подобрать подходящий вариант.
              </p>

              <div className="building-stats">
                <div>
                  <strong>12</strong>
                  <span>Этажей</span>
                </div>
                <div>
                  <strong>01</strong>
                  <span>Жилой корпус</span>
                </div>
              </div>

              <h4>Выберите этаж</h4>

              <div className="floor-buttons">
                {Array.from({ length: 12 }, (_, i) => i + 1).map(
                  (number) => (
                    <button
                      key={number}
                      onClick={() => selectFloor(number)}
                    >
                      {number}
                    </button>
                  )
                )}
              </div>
            </div>

          </div>
        )}



          {stage === "floor" && (
            <div className="floor-image">
              <img
                src="/images/floor-plan.png"
                alt="План этажа"
              />

              {[1, 2].map((number) => (
                <div
                  key={number}
                  className={`apartment-hotspot apartment-${number}`}
                  onMouseEnter={() => setHovered(number)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <span className="apartment-number">
                    Квартира {number}
                  </span>

                  <div className="apartment-actions">
                  <button type="button">
                    Купить
                  </button>

                  <Link
                    className="apartment-tour-button"
                    to={`/tour?building=${building}&floor=${floor}&apartment=${number}`}
                  >
                    3D-прогулка
                  </Link>
                </div>
                </div>
              ))}
            </div>
          )}


          {stage === "apartment" && (
            <div className="apartment-info">
              <h2>Квартира {apartment}</h2>
              <p>Корпус: {building}</p>
              <p>Этаж: {floor}</p>
              <p>Площадь: уточняется</p>
              <p>Количество комнат: уточняется</p>

              <button>Купить</button>
              <button>3D-прогулка</button>
            </div>
          )}

        </motion.div>
      </AnimatePresence>

    </section>
  );
}

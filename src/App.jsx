
import { useState } from "react";
import { Link, Routes, Route } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, X, ArrowUpRight, Building2,
  MapPin, Trees, Car, Home
} from "lucide-react";
import "./App.css";
import Apartment3D from "./components/Apartment3D";

const buildings = [
  {
    number: "01",
    name: "Корпус №1",
    description: "Первый жилой корпус GIMNAZIYA 1.",
    status: "Информация уточняется",
  },
  {
    number: "02",
    name: "Корпус №2",
    description: "Второй жилой корпус GIMNAZIYA 1.",
    status: "Информация уточняется",
  },
  {
    number: "03",
    name: "Корпус №3",
    description: "Третий жилой корпус GIMNAZIYA 1.",
    status: "Информация уточняется",
  },
];

function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  
  const [selectedBuilding, setSelectedBuilding] = useState(0);

  const currentBuilding = buildings[selectedBuilding];
  const [selectedFloor, setSelectedFloor] = useState(5);
  const [selectedApartment, setSelectedApartment] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState("living");

  const roomData = {
    living: {
      name: "Гостиная",
      area: "22.5 м²",
      description: "Просторная гостиная для отдыха и семейного общения."
    },
    bedroom: {
      name: "Спальня",
      area: "15.0 м²",
      description: "Уютная спальня с местом для хранения вещей."
    },
    kitchen: {
      name: "Кухня",
      area: "12.0 м²",
      description: "Функциональная кухня с обеденной зоной."
    },
    bathroom: {
      name: "Ванная",
      area: "5.5 м²",
      description: "Современная ванная комната."
    },
    hallway: {
      name: "Прихожая",
      area: "7.0 м²",
      description: "Удобная входная зона."
    }
  };
  const apartments = [
    { number: "01", rooms: "2 комнаты", area: "45 м²", price: "Уточняется" },
    { number: "02", rooms: "3 комнаты", area: "62 м²", price: "Уточняется" },
    { number: "03", rooms: "3 комнаты", area: "78 м²", price: "Уточняется" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site">
      <header className="header">
        <a className="logo" href="#home" onClick={closeMenu}>
          GIMNAZIYA <span>1</span>
          <small>RESIDENTIAL COMPLEX</small>
        </a>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#home" onClick={closeMenu}>Главная</a>
          <a href="#about" onClick={closeMenu}>О проекте</a>
          <a href="#masterplan" onClick={closeMenu}>Генплан</a>
          <a href="#buildings" onClick={closeMenu}>Корпуса</a>
          <a href="#contact" onClick={closeMenu}>Контакты</a>
        </nav>

        <a className="header-button" href="#buildings">
          Выбрать квартиру <ArrowUpRight size={16} />
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Открыть меню"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />

          <div className="hero-overlay" />

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="eyebrow">
              <span className="dot" />
              НОВЫЙ УРОВЕНЬ ЖИЗНИ
            </span>

            <h1>
              Пространство<br />
              для <em>новой</em> жизни.
            </h1>

            <p>
              GIMNAZIYA 1 — современный жилой комплекс,
              созданный для комфорта, гармонии и вашего будущего.
            </p>

            <div className="hero-actions">
              <a href="#buildings" className="primary-button">
                Выбрать квартиру <ArrowUpRight size={18} />
              </a>
              <a href="#about" className="text-button">
                О проекте <span>↗</span>
              </a>
            </div>
          </motion.div>

          <div className="hero-bottom">
            <span>СОВРЕМЕННАЯ АРХИТЕКТУРА</span>
            <span>01 — 03 / RESIDENCE</span>
          </div>

          <div className="scroll-indicator">
            <span />
            SCROLL TO EXPLORE
          </div>
        </section>

        <section className="intro section" id="about">
          <motion.div
            className="intro-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label">01 / О ПРОЕКТЕ</span>
            <h2>
              Архитектура,<br />
              в которой <em>хочется жить.</em>
            </h2>
          </motion.div>

          <div className="intro-description">
            <p>
              Три современных корпуса, продуманная территория
              и пространство, в котором каждая деталь
              направлена на качество жизни.
            </p>
            <a href="#masterplan" className="underlined-link">
              Исследовать проект <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="features">
            <div className="feature">
              <Building2 />
              <strong>03</strong>
              <span>Жилых корпуса</span>
            </div>
            <div className="feature">
              <Home />
              <strong>12</strong>
              <span>Этажей в корпусе</span>
            </div>
            <div className="feature">
              <Trees />
              <strong>01</strong>
              <span>Зелёная территория</span>
            </div>
            <div className="feature">
              <Car />
              <strong>01</strong>
              <span>Парковочная зона</span>
            </div>
          </div>
        </section>
        <section className="masterplan section" id="masterplan">
          <div className="section-top">
            <div>
              <span className="section-label">02 / ТЕРРИТОРИЯ</span>
              <h2>Генеральный <em>план.</em></h2>
            </div>
          <span className="section-note">
            INTERACTIVE MASTERPLAN
          </span>
        </div>

        <div className="interactive-plan">
          <div className="plan-visual">
            <div className="plan-label">GIMNAZIYA 1</div>

            <div className="plan-buildings">
              {buildings.map((building, index) => (
                <motion.button
                  key={building.number}
                  className={
                    selectedBuilding === index
                      ? `plan-building active plan-${index + 1}`
                      : `plan-building plan-${index + 1}`
                  }
                  onClick={() => setSelectedBuilding(index)}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Building2 size={25} />
                  <strong>{building.number}</strong>
                  <span>КОРПУС</span>
                </motion.button>
              ))}
            </div>

            <div className="plan-green-area">
              <Trees size={25} />
              <span>ЗЕЛЁНАЯ ЗОНА</span>
            </div>

            <div className="plan-parking">
              <Car size={20} />
              <span>ПАРКОВКА</span>
            </div>

            <span className="plan-compass">N ↑</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              className="plan-information"
              key={currentBuilding.number}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <span className="section-label">
                ВЫБРАННЫЙ ОБЪЕКТ
              </span>

              <h3>{currentBuilding.name}</h3>

              <p>{currentBuilding.description}</p>

              <div className="plan-info-line">
                <span>Номер корпуса</span>
                <strong>{currentBuilding.number}</strong>
              </div>

              <div className="plan-info-line">
                <span>Статус данных</span>
                <strong>{currentBuilding.status}</strong>
              </div>

              <a href="#buildings" className="primary-button">
                Перейти к корпусам
                <ArrowUpRight size={18} />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>


        <section className="buildings-section section" id="buildings">
          <div className="section-top">
            <div>
              <span className="section-label">03 / ВЫБОР НЕДВИЖИМОСТИ</span>
              <h2>Выберите свой <em>корпус.</em></h2>
            </div>
            <span className="section-note">
              03 RESIDENTIAL BUILDINGS
            </span>
          </div>

          <div className="building-grid">
            {buildings.map((building, index) => (
              <motion.article
                className="building-card"
                key={building.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className={`building-image building-${index + 1}`}>
                  <span className="building-number">
                    {building.number}
                  </span>
                  <a href="#contact" className="round-arrow">
                    <ArrowUpRight />
                  </a>
                </div>
                <div className="building-info">
                  <h3>{building.name}</h3>
                  <div>
                    <span>{building.floors}</span>
                    <span>{building.apartments}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>


        <section className="apartments-section section" id="apartments">
          <div className="section-top">
            <div>
              <span className="section-label">04 / ВЫБОР КВАРТИРЫ</span>
              <h2>Найдите свой <em>дом.</em></h2>
            </div>
            <span className="section-note">APARTMENT SELECTOR</span>
          </div>

          <div className="apartment-selector">
            <div className="selector-heading">
              <h3>Выберите корпус</h3>
              <span>GIMNAZIYA 1</span>
            </div>

            <div className="selector-buildings">
              {buildings.map((building, index) => (
                <button
                  key={building.number}
                  className={selectedBuilding === index ? "selector-tab selected" : "selector-tab"}
                  onClick={() => {
                    setSelectedBuilding(index);
                    setSelectedApartment(null);
                  }}
                >
                  Корпус {building.number}
                </button>
              ))}
            </div>

            <div className="selector-heading floor-heading">
              <h3>Выберите этаж</h3>
              <span>12 ЭТАЖЕЙ</span>
            </div>

            <div className="floor-grid">
              {Array.from({ length: 12 }, (_, i) => 12 - i).map(floor => (
                <button
                  key={floor}
                  className={selectedFloor === floor ? "floor-button selected" : "floor-button"}
                  onClick={() => {
                    setSelectedFloor(floor);
                    setSelectedApartment(null);
                  }}
                >
                  {floor}
                </button>
              ))}
            </div>

            <div className="selector-heading apartment-heading">
              <h3>Квартиры на {selectedFloor} этаже</h3>
              <span>ДЕМОНСТРАЦИОННЫЕ ДАННЫЕ</span>
            </div>

            <div className="apartment-grid">
              {apartments.map(apartment => (
                <motion.button
                  key={apartment.number}
                  className={
                    selectedApartment === apartment.number
                      ? "apartment-card selected"
                      : "apartment-card"
                  }
                  onClick={() => setSelectedApartment(apartment.number)}
                  whileHover={{ y: -5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="apartment-icon">
                    <Home size={25} />
                    <span>№ {apartment.number}</span>
                  </div>

                  <strong>{apartment.area}</strong>
                  <span>{apartment.rooms}</span>
                  <small>Цена: {apartment.price}</small>

                  <span className="apartment-select">
                    {selectedApartment === apartment.number
                      ? "ВЫБРАНА ✓"
                      : "ВЫБРАТЬ ↗"}
                  </span>
                </motion.button>
              ))}
            </div>

            <AnimatePresence>
              {selectedApartment && (
                <motion.div
                  className="selected-apartment"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <div>
                    <span className="section-label">ВАШ ВЫБОР</span>
                    <h3>
                      Корпус {selectedBuilding + 1} ·
                      Этаж {selectedFloor} ·
                      Квартира {selectedApartment}
                    </h3>
                    <p>Вы выбрали демонстрационную квартиру.</p>
                  </div>

                  <button
                    className="primary-button"
                    onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Оставить заявку <ArrowUpRight size={18} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        <section className="floorplan-section section" id="floorplan">
          <div className="section-top">
            <div>
              <span className="section-label">05 / ПЛАНИРОВКА</span>
              <h2>Каждая деталь <em>важна.</em></h2>
            </div>
            <span className="section-note">2D APARTMENT PLAN</span>
          </div>

          <div className="floorplan-layout">
            <div className="floorplan-drawing">

              <div className="floorplan-top-label">
                ДВУХКОМНАТНАЯ КВАРТИРА
              </div>

              <div className="room-map">
                <button
                  className={`room living-room ${selectedRoom === "living" ? "room-active" : ""}`}
                  onClick={() => setSelectedRoom("living")}
                >
                  <span>ГОСТИНАЯ</span>
                  <strong>22.5 м²</strong>
                </button>

                <button
                  className={`room bedroom-room ${selectedRoom === "bedroom" ? "room-active" : ""}`}
                  onClick={() => setSelectedRoom("bedroom")}
                >
                  <span>СПАЛЬНЯ</span>
                  <strong>15.0 м²</strong>
                </button>

                <button
                  className={`room kitchen-room ${selectedRoom === "kitchen" ? "room-active" : ""}`}
                  onClick={() => setSelectedRoom("kitchen")}
                >
                  <span>КУХНЯ</span>
                  <strong>12.0 м²</strong>
                </button>

                <button
                  className={`room bathroom-room ${selectedRoom === "bathroom" ? "room-active" : ""}`}
                  onClick={() => setSelectedRoom("bathroom")}
                >
                  <span>ВАННАЯ</span>
                  <strong>5.5 м²</strong>
                </button>

                <button
                  className={`room hallway-room ${selectedRoom === "hallway" ? "room-active" : ""}`}
                  onClick={() => setSelectedRoom("hallway")}
                >
                  <span>ПРИХОЖАЯ</span>
                  <strong>7.0 м²</strong>
                </button>
              </div>

              <div className="floorplan-bottom-label">
                ПЛАНИРОВКА / GIMNAZIYA 1
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                className="room-details"
                key={selectedRoom}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <span className="section-label">ВЫБРАННОЕ ПОМЕЩЕНИЕ</span>

                <h3>{roomData[selectedRoom].name}</h3>

                <div className="room-area">
                  {roomData[selectedRoom].area}
                </div>

                <p>{roomData[selectedRoom].description}</p>

                <div className="room-details-line">
                  <span>Тип квартиры</span>
                  <strong>Двухкомнатная</strong>
                </div>

                <div className="room-details-line">
                  <span>Помещение</span>
                  <strong>{roomData[selectedRoom].name}</strong>
                </div>

                <div className="room-details-line">
                  <span>Общая площадь</span>
                  <strong>62 м²</strong>
                </div>

                <Link to="/tour" className="primary-button">
                  3D-прогулка <ArrowUpRight size={18} />
                </Link>

                <a href="#contact" className="primary-button">
                  Оставить заявку <ArrowUpRight size={18} />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <section className="contact section" id="contact">
          <span className="section-label">04 / СВЯЗЬ С НАМИ</span>
          <h2>Ваш новый дом<br />начинается <em>здесь.</em></h2>
          <p>Оставьте заявку, чтобы узнать больше о проекте.</p>
          <a href="mailto:info@example.com" className="primary-button">
            Связаться с нами <ArrowUpRight size={18} />
          </a>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">
          GIMNAZIYA <span>1</span>
          <small>RESIDENTIAL COMPLEX</small>
        </a>
        <span>© 2026 GIMNAZIYA 1. CONCEPT PROJECT.</span>
        <a href="#home">НАВЕРХ ↑</a>
      </footer>
    </div>
  );
}
function TourPage() {
  return (
    <div className="site">
      <header className="header">
        <Link to="/" className="logo">
          GIMNAZIYA <span>1</span>
          <small>RESIDENTIAL COMPLEX</small>
        </Link>

        <Link to="/" className="header-button">
          ← На главную
        </Link>
      </header>

      <main>
        <section className="section">
          <div className="container">
            <h2>3D-прогулка по квартире</h2>
            <p>Осмотрите интерьер квартиры в 3D.</p>

            <Apartment3D />
          </div>
        </section>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/tour" element={<TourPage />} />
    </Routes>
  );
}
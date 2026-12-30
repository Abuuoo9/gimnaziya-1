import ApartmentExplorer from "./components/ApartmentExplorer";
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
        <ApartmentExplorer />
        </main>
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
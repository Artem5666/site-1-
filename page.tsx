"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import './portal.css'; 

const LANG_TEXTS: Record<string, any> = {
    RU: {
        subtitle: "Портал Экосистемы",
        m1Title: "Склад и Линия", m1Desc: "Главный модуль управления складом. Приемка, списание, сканер артикулов и интерактивная карта цеха.",
        m2Title: "Сборка (BOM)", m2Desc: "Управление спецификациями и рецептами жгутов. Автоматическое списание сырья со схемы цеха при сборке готовой продукции.",
        m3Title: "План закупок", m3Desc: "Умный калькулятор (MRP). Рассчитывает дефицит сырья для выполнения заказов с учетом остатков на линии и на складе.",
        m4Title: "Аналитика AI", m4Desc: "Дашборд для руководства. Графики производства, топ расходов сырья и моментальная отправка отчетов в Telegram.",
        m5Title: "Терминал Оператора", m5Desc: "Мобильное рабочее место для цеха. Личный ПИН-код, отправка отчетов о сборке и интеграция с Telegram."
    },
    EN: {
        subtitle: "Ecosystem Portal",
        m1Title: "Warehouse & Line", m1Desc: "Main warehouse management module. Receiving, write-offs, SKU scanner, and interactive workshop map.",
        m2Title: "Assembly (BOM)", m2Desc: "Management of specifications and harness recipes. Automatic write-off of raw materials from the workshop layout during assembly.",
        m3Title: "Procurement Plan", m3Desc: "Smart calculator (MRP). Calculates raw material shortages for orders, considering line and warehouse balances.",
        m4Title: "AI Analytics", m4Desc: "Management dashboard. Production charts, top raw material expenses, and instant report sending to Telegram.",
        m5Title: "Operator Terminal", m5Desc: "Mobile workplace for the shop floor. Personal PIN, assembly report submission, and Telegram integration."
    },
    PL: {
        subtitle: "Portal Ekosystemu",
        m1Title: "Magazyn i Linia", m1Desc: "Główny moduł zarządzania magazynem. Przyjęcia, odpisy, skaner kodów i interaktywna mapa warsztatu.",
        m2Title: "Montaż (BOM)", m2Desc: "Zarządzanie specyfikacjami i recepturami. Automatyczne odpisywanie surowców ze schematu warsztatu podczas montażu.",
        m3Title: "Plan Zakupów", m3Desc: "Inteligentny kalkulator (MRP). Oblicza braki surowców do zamówień, uwzględniając stany na linii i w magazynie.",
        m4Title: "Analityka AI", m4Desc: "Pulpit dla kierownictwa. Wykresy produkcji, top wydatków na surowce i błyskawiczne wysyłanie raportów na Telegram.",
        m5Title: "Terminal Operatora", m5Desc: "Mobilne stanowisko pracy. Osobisty PIN, wysyłanie raportów z montażu i integracja z Telegramem."
    },
    IT: {
        subtitle: "Portale Ecosistema",
        m1Title: "Magazzino e Linea", m1Desc: "Modulo principale magazzino. Ricezione, scarico, scanner SKU e mappa interattiva dell'officina.",
        m2Title: "Assemblaggio (BOM)", m2Desc: "Gestione distinte base e ricette. Scarico automatico materie prime dallo schema dell'officina durante l'assemblaggio.",
        m3Title: "Piano Acquisti", m3Desc: "Calcolatore intelligente (MRP). Calcola le carenze di materie prime per gli ordini, considerando le giacenze in linea e magazzino.",
        m4Title: "Analisi AI", m4Desc: "Dashboard direzionale. Grafici di produzione, top spese materie prime e invio istantaneo report su Telegram.",
        m5Title: "Terminale Operatore", m5Desc: "Postazione mobile per l'officina. PIN personale, invio report di assemblaggio e integrazione Telegram."
    }
};

export default function PortalPage() {
  const router = useRouter();
  const [lang, setLang] = useState('RU');
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const savedLang = localStorage.getItem('ua_lang') || 'RU';
    setLang(savedLang);
    const isDark = localStorage.getItem('ua_theme') !== 'light';
    setTheme(isDark ? 'dark' : 'light');
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('ua_theme', newTheme);
  };

  const changeLang = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedLang = e.target.value;
    setLang(selectedLang);
    localStorage.setItem('ua_lang', selectedLang); 
  };

  const t = LANG_TEXTS[lang] || LANG_TEXTS['RU'];

  return (
    <div className="portal-root" data-theme={theme}>
      <header className="portal-header">
        <div className="portal-logo">
            <h1>UNION <span>ALPHA</span></h1>
            <p>{t.subtitle}</p>
        </div>
        <div className="portal-controls">
            <select value={lang} onChange={changeLang}>
                <option value="RU">🇷🇺 RU</option>
                <option value="EN">🇬🇧 EN</option>
                <option value="PL">🇵🇱 PL</option>
                <option value="IT">🇮🇹 IT</option>
            </select>
            <button className="btn-theme" onClick={toggleTheme} title="Тема ☀️/🌙">🌓</button>
        </div>
      </header>

      <div className="portal-grid">
        <div className="module-card card-warehouse" onClick={() => router.push('/warehouse')}>
            <div><div className="icon">📦</div><h2>{t.m1Title}</h2><p>{t.m1Desc}</p></div>
            <div className="arrow" style={{color: 'var(--c-warehouse)'}}>➔</div>
        </div>
        <div className="module-card card-recipes" onClick={() => router.push('/recipes')}>
            <div><div className="icon">🍲</div><h2>{t.m2Title}</h2><p>{t.m2Desc}</p></div>
            <div className="arrow" style={{color: 'var(--c-recipes)'}}>➔</div>
        </div>
        
        <div className="module-card card-plan" onClick={() => router.push('/plan')}>
            <div><div className="icon">🧮</div><h2>{t.m3Title}</h2><p>{t.m3Desc}</p></div>
            <div className="arrow" style={{color: 'var(--c-plan)'}}>➔</div>
        </div>

        {/* Аналитика пока останется с заглушкой, так как мы ее еще не перенесли на React */}
        <div className="module-card card-analytics" onClick={() => alert('Модуль аналитики пока в разработке!')}>
            <div><div className="icon">📊</div><h2>{t.m4Title}</h2><p>{t.m4Desc}</p></div>
            <div className="arrow" style={{color: 'var(--c-analytics)'}}>➔</div>
        </div>
        
        {/* ИСПРАВЛЕНО: Теперь перекидывает на /operators */}
        <div className="module-card card-operator" onClick={() => router.push('/operators')} style={{gridColumn: '1 / -1', minHeight: '180px'}}>
            <div><div className="icon">👷</div><h2>{t.m5Title}</h2><p>{t.m5Desc}</p></div>
            <div className="arrow" style={{color: 'var(--c-operator)'}}>➔</div>
        </div>
      </div>
      <div className="portal-footer">Powered by Artem Kuntso</div>
    </div>
  );
}
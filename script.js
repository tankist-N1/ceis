// Данные из шаблона
const state = {
    balances: {
        savings: 50912.61,
        investments: 30756.25,
        piggy: 20256.36,
        total: 157925
    },
    // Накопительный счет (подарочные 5000) - НЕ увеличивается при покупках
    savingsAccount: {
        balance: 5000,
        giftReceived: true,
        initialGift: 5000
    },
    portfolio: {
        total: 81550.50,
        totalChange: 2650.00,
        totalChangePercent: 3.36,
        assets: [
            {
                type: 'Акции',
                percentage: 73.02,
                amount: 59550.00,
                change: 1950.00,
                changePercent: 3.39,
                holdings: [
                    { name: 'ГАЗПРОМ ао', shares: 225, price: 264.67, amount: 59550.00, change: 1950.00, changePercent: 3.39 }
                ]
            },
            {
                type: 'Облигации',
                percentage: 21.46,
                amount: 17500.00,
                change: 700.00,
                changePercent: 4.17,
                holdings: [
                    { name: 'СберИОС101', shares: 140, price: 264.67, amount: 17500.00, change: 700.00, changePercent: 4.17 }
                ]
            },
            {
                type: 'Валюта',
                percentage: 5.52,
                amount: 4500.50,
                change: 0,
                changePercent: 0,
                holdings: [
                    { name: 'Рубли', amount: 4500.50 }
                ]
            }
        ]
    },
    // Зафиксированные активы (из кнопки "Зафиксировать")
    fixedAssets: [],
    // Купленные активы (из кнопки "Купить")
    purchasedAssets: [],
    user: {
        name: 'Александр',
        status: 'Квалифицированный инвестор',
        account: '4082 •••• 1234',
        tariff: 'Premium',
        notifications: 3
    }
};

// Настройки безопасного режима
let safeMode = {
    enabled: false,
    autoStopLoss: true,
    stopLossPercent: 5,
    diversifyEnabled: true,
    maxPerStock: 20,
    notificationsEnabled: true
};

// ===== Ачивки из шаблона (с акциями вместо денег) =====
let achievements = [
    { 
        id: 1, 
        title: 'Добытчик', 
        desc: 'Новый счёт или продукт', 
        icon: '⛏️', 
        progress: 1, 
        max: 1, 
        reward: 'GAZP', // Тикер акции Газпром
        rewardAmount: 10, // Количество акций
        unlocked: true, 
        claimed: false 
    },
    { 
        id: 2, 
        title: 'Невозмутимый', 
        desc: 'Стабильный инвестор', 
        icon: '😎', 
        progress: 1, 
        max: 1, 
        reward: 'SBER', // Тикер акции Сбербанк
        rewardAmount: 5, // Количество акций
        unlocked: true, 
        claimed: false 
    },
    { 
        id: 3, 
        title: 'Квалифицированный инвестор', 
        desc: 'Повышенный статус', 
        icon: '📈', 
        progress: 1, 
        max: 1, 
        reward: 'LKOH', // Тикер акции Лукойл
        rewardAmount: 1, // Количество акций
        unlocked: true, 
        claimed: false 
    }
];

// Данные об акциях для рынка
const stocks = [
    { ticker: 'GAZP', name: 'Газпром', price: 128.46, change: -2.0, volume: '7.7B', marketCap: '3.2T' },
    { ticker: 'SBER', name: 'Сбербанк', price: 262.08, change: 0.5, volume: '5.4B', marketCap: '5.8T' },
    { ticker: 'LKOH', name: 'ЛУКОЙЛ', price: 6780.50, change: -0.8, volume: '6.1B', marketCap: '4.5T' },
    { ticker: 'YNDX', name: 'Яндекс', price: 2850.00, change: 1.2, volume: '2.3B', marketCap: '1.1T' },
    { ticker: 'PLZL', name: 'Полюс', price: 12450.00, change: -2.1, volume: '4.5B', marketCap: '2.8T' }
];

// Индексы рынка
const marketIndices = {
    moex: 3245,
    moexChange: 0.8,
    oil: 75.68,
    oilChange: -4.06,
    gold: 5397.50,
    goldChange: -2.72,
    yuan: 11.21,
    yuanChange: 0,
    dollar: 91.45,
    dollarChange: 0.3
};

// ===== НОВОСТИ ДЛЯ АКЦИЙ =====
const stockNews = {
    GAZP: [
        {
            title: 'Газпром увеличил поставки газа в Китай по "Силе Сибири" на 37%',
            time: '2 часа назад',
            impact: 'positive',
            source: 'Интерфакс',
            summary: 'Экспорт газа в Китай достиг рекордных 15 млрд куб. м за 1 квартал 2024'
        },
        {
            title: 'Совет директоров рекомендовал дивиденды за 2023 год - 16,61 ₽ на акцию',
            time: 'вчера',
            impact: 'positive',
            source: 'РБК',
            summary: 'Дивидендная доходность может составить около 13%'
        },
        {
            title: 'ЕС обсуждает новые ограничения импорта российского СПГ',
            time: '3 часа назад',
            impact: 'negative',
            source: 'Bloomberg',
            summary: '14-й пакет санкций может затронуть поставки сжиженного газа'
        }
    ],
    SBER: [
        {
            title: 'Сбербанк отчитался о рекордной чистой прибыли за 1 квартал: +14%',
            time: '1 час назад',
            impact: 'positive',
            source: 'ТАСС',
            summary: 'Прибыль составила 387 млрд руб., превысив прогнозы аналитиков'
        },
        {
            title: 'ЦБ РФ рассматривает повышение ключевой ставки до 17%',
            time: '5 часов назад',
            impact: 'negative',
            source: 'Ведомости',
            summary: 'Это может снизить кредитование и маржинальность банков'
        },
        {
            title: 'Сбер запустил исламское финансирование в 5 регионах',
            time: 'вчера',
            impact: 'neutral',
            source: 'Коммерсант',
            summary: 'Новый продукт может привлечь дополнительных клиентов'
        }
    ],
    LKOH: [
        {
            title: 'ЛУКОЙЛ увеличил добычу нефти на 3.2% благодаря новым проектам',
            time: '4 часа назад',
            impact: 'positive',
            source: 'Reuters',
            summary: 'Компания ввела в эксплуатацию месторождение им. Маганова'
        },
        {
            title: 'Цены на нефть Brent упали ниже $80 на опасениях спроса',
            time: '2 часа назад',
            impact: 'negative',
            source: 'Bloomberg',
            summary: 'Это негативно влияет на выручку нефтяных компаний'
        },
        {
            title: 'ЛУКОЙЛ может выплатить спецдивиденды после продажи активов',
            time: 'вчера',
            impact: 'positive',
            source: 'РБК',
            summary: 'Сумма выплат может составить около 500 руб. на акцию'
        }
    ],
    YNDX: [
        {
            title: 'Яндекс объявил о реструктуризации: нидерландская Yandex N.V. продаст бизнес',
            time: '3 часа назад',
            impact: 'positive',
            source: 'Интерфакс',
            summary: 'Сделка оценивается в 475 млрд руб., российский бизнес продолжит работу'
        },
        {
            title: 'Яндекс.Маркет вышел на самоокупаемость в 1 квартале',
            time: 'вчера',
            impact: 'positive',
            source: 'Коммерсант',
            summary: 'EBITDA сегмента впервые стал положительным'
        },
        {
            title: 'ФАС проверяет ценообразование Яндекс.Такси',
            time: '6 часов назад',
            impact: 'negative',
            source: 'ТАСС',
            summary: 'Ведомство ищет признаки завышения цен в период спроса'
        }
    ],
    PLZL: [
        {
            title: 'Золото обновило исторический максимум выше $2400 за унцию',
            time: '2 часа назад',
            impact: 'positive',
            source: 'Bloomberg',
            summary: 'Рост цен на золото увеличивает выручку Полюса'
        },
        {
            title: 'Полюс увеличил производство золота на 8% в 1 квартале',
            time: 'вчера',
            impact: 'positive',
            source: 'Интерфакс',
            summary: 'Компания подтвердила годовой прогноз в 2.8-2.9 млн унций'
        },
        {
            title: 'Новые санкции против российского золота вступили в силу',
            time: '5 часов назад',
            impact: 'negative',
            source: 'Reuters',
            summary: 'Экспорт в недружественные страны запрещен, но перенаправлен в Азию'
        }
    ]
};

console.log('1. Скрипт стартанул');
console.log('2. Ищем content:', document.getElementById('content'));

// Уведомления
function showNotification(title, msg) {
    const notif = document.createElement('div');
    notif.style.cssText = `
        position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
        background: #1e222a; color: white; padding: 16px 24px;
        border-radius: 30px; border: 1px solid #ffd700; z-index: 9999;
        box-shadow: 0 10px 30px black; max-width: 350px; width: 90%;
    `;
    notif.innerHTML = `<strong>${title}</strong><br>${msg}`;
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 3000);
}

// ===== ПОЛУЧЕНИЕ НАГРАДЫ (АКЦИИ ВМЕСТО ДЕНЕГ) =====
function claimReward(id) {
    const ach = achievements.find(a => a.id === id);
    if (ach && !ach.claimed) {
        ach.claimed = true;
        
        // Находим акцию по тикеру
        const stock = stocks.find(s => s.ticker === ach.reward);
        
        if (stock) {
            // Добавляем акции в купленные активы
            const purchasedAsset = {
                id: Date.now() + Math.random(),
                ticker: stock.ticker,
                name: stock.name,
                purchasePrice: stock.price,
                purchaseDate: new Date().toLocaleDateString('ru-RU'),
                currentPrice: stock.price,
                change: 0,
                shares: ach.rewardAmount,
                news: stockNews[stock.ticker] || []
            };
            
            state.purchasedAssets.push(purchasedAsset);
            
            showNotification(' Награда получена', 
                `${ach.rewardAmount} акций ${stock.name} (${stock.ticker}) добавлены в портфель`);
        }
        
        renderProfile(); // Обновляем профиль после получения награды
    }
}

// ===== СИСТЕМА ИНТЕРАКТИВНОГО ОБУЧЕНИЯ =====
const tutorialSteps = [
    // === ОСНОВЫ ИНВЕСТИЦИЙ ===
    {
        element: '.portfolio-value',
        title: 'Что такое портфель?',
        text: 'Портфель — это сумма всех ваших активов: акций, облигаций и валюты. Изменение показывает, сколько вы заработали или потеряли с начала инвестирования.'
    },
    {
        element: '.portfolio-value .change',
        title: 'Доходность',
        text: 'Зеленый цвет означает прибыль, красный — убыток. Процент показывает, насколько изменилась стоимость ваших инвестиций относительно вложений.'
    },
    {
        element: '.action-buttons',
        title: 'Покупка и заявки',
        text: 'Купить — моментальная сделка по текущей цене. Заявки — отложенные ордера, которые исполнятся при достижении нужной цены.'
    },
    
    // === АКТИВЫ И ДИВЕРСИФИКАЦИЯ ===
    {
        element: '.asset-section',
        title: 'Типы активов',
        text: 'Акции — доля в компании, облигации — долг компании или государства, валюта — денежные единицы разных стран. Диверсификация снижает риски.'
    },
    {
        element: '.asset-percentage',
        title: 'Диверсификация',
        text: 'Процент показывает долю актива в портфеле. Чем больше разных активов, тем меньше вы зависите от падения одного инструмента.'
    },
    {
        element: '.holding-item',
        title: 'Детали актива',
        text: 'Здесь видно точное количество акций, их текущую цену и доходность по каждой позиции. Сумма = цена × количество.'
    },
    
    // === РЫНОК И ИНСТРУМЕНТЫ ===
    {
        element: '.instruments-section',
        title: 'Инструменты рынка',
        text: 'Фьючерсы — контракты на будущую поставку, акции — ценные бумаги компаний, облигации — долговые расписки, фонды — готовые корзины активов.'
    },
    {
        element: '.stock-card',
        title: 'Карточка акции',
        text: 'Показывает название компании, тикер (короткий код), текущую цену и изменение в процентах. Зеленый — рост, красный — падение.'
    },
    {
        element: '.stock-change',
        title: 'Процент изменения',
        text: 'Показывает, на сколько процентов изменилась цена с момента прошлых торгов. +5% означает рост, -3% — падение.'
    },
    
    // === ДЕЙСТВИЯ С АКЦИЯМИ ===
    {
        element: '.action-button.blue',
        title: 'Зафиксировать',
        text: 'Устанавливает ценовой ориентир. Вы получите уведомление, когда цена достигнет этого уровня, но сделка не совершится автоматически.'
    },
    {
        element: '.action-button.green',
        title: 'Купить',
        text: 'Мгновенная покупка акции по текущей рыночной цене. Сумма списывается с инвестиционного счета, акции зачисляются в портфель.'
    },
    
    // === БЕЗОПАСНОСТЬ И РИСКИ ===
    {
        element: '.card:has(.switch)',
        title: 'Безопасный режим',
        text: 'Автоматически устанавливает стоп-лоссы на все акции, следит за диверсификацией и предупреждает о рисках. Идеально для новичков.'
    },
    {
        element: '.switch',
        title: 'Авто-стоп-лосс',
        text: 'При включении для каждой купленной акции автоматически выставляется защита на 5% ниже цены покупки. Можно настроить процент.'
    },
    
    // === АНАЛИТИКА И НОВОСТИ ===
    {
        element: '.search-header svg',
        title: 'Поиск инструментов',
        text: 'Ищите акции, облигации и фонды по названию или тикеру. Быстрый доступ к любому инструменту.'
    },
    {
        element: '.news-feed-item',
        title: 'Новости',
        text: 'Влияют на цены акций. Позитивные новости обычно поднимают цену, негативные — снижают. Следите за лентой.'
    },
    {
        element: '.tag',
        title: 'Связанные активы',
        text: 'Теги показывают, каких акций касается новость. Цвет показывает ожидаемое влияние: зеленый — хорошо, красный — плохо.'
    },
    
    // === ДОСТИЖЕНИЯ И МОТИВАЦИЯ ===
    {
        element: '.achievement-card',
        title: 'Достижения',
        text: 'Награды за активность и успехи. Дают бонусы к балансу и помогают отслеживать прогресс в инвестировании.'
    },
    {
        element: '.claimable',
        title: 'Доступная награда',
        text: 'Золотая подсветка означает, что достижение выполнено и можно забрать бонус. Нажмите кнопку "Забрать", чтобы получить деньги.'
    },
    
    // === ПРОФИЛЬ И НАСТРОЙКИ ===
    {
        element: '.menu-item:contains("Настройки")',
        title: 'Настройки профиля',
        text: 'Измените личные данные, настройте уведомления, включите двухфакторную аутентификацию для безопасности.'
    },
    {
        element: '.menu-item:contains("Уведомления")',
        title: 'Уведомления',
        text: 'Оповещения о срабатывании стоп-лоссов, достижении ценовых уровней и важных событиях в портфеле.'
    },
    {
        element: '.app-version',
        title: 'Версия приложения',
        text: 'Регулярно обновляйте приложение для доступа к новым функциям и улучшениям безопасности.'
    },
    
    // === НАВИГАЦИЯ ===
    {
        element: '.bottom-nav',
        title: 'Навигация',
        text: 'Главная — обзор портфеля. Рынок — покупка активов. Новости — аналитика. Помощь — обучение. Профиль — настройки и достижения.'
    },
    {
        element: '.nav-item[data-page="market"]',
        title: 'Раздел Рынок',
        text: 'Здесь вы покупаете акции, облигации и фонды. Также доступна фиксация цен.'
    },
    {
        element: '.nav-item[data-page="profile"]',
        title: 'Раздел Профиль',
        text: 'Ваши достижения, безопасный режим, настройки и личная информация. Следите за прогрессом.'
    }
];

let tutorialCompleted = false;
let currentTutorialStep = 0;
let tutorialActive = false;

// Функция запуска обучения
function startTutorial() {
    if (tutorialActive) return;
    
    tutorialActive = true;
    currentTutorialStep = 0;
    
    // Затемняем фон
    const overlay = document.createElement('div');
    overlay.id = 'tutorial-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        z-index: 9998;
        pointer-events: none;
    `;
    document.body.appendChild(overlay);
    
    showTutorialStep();
}

// Показать текущий шаг обучения
function showTutorialStep() {
    if (currentTutorialStep >= tutorialSteps.length) {
        finishTutorial();
        return;
    }
    
    const step = tutorialSteps[currentTutorialStep];
    
    // Ищем элемент по селектору
    let element = null;
    
    // Специальная обработка для селекторов с :contains
    if (step.element.includes(':contains')) {
        const selector = step.element.split(':contains')[0];
        const text = step.element.split('"')[1];
        const elements = document.querySelectorAll(selector);
        for (let el of elements) {
            if (el.textContent.includes(text)) {
                element = el;
                break;
            }
        }
    } else {
        element = document.querySelector(step.element);
    }
    
    // Если элемент не найден, пропускаем шаг
    if (!element) {
        currentTutorialStep++;
        showTutorialStep();
        return;
    }
    
    // Подсветка элемента
    element.style.position = 'relative';
    element.style.zIndex = '10000';
    element.style.boxShadow = '0 0 0 4px #27AE60';
    element.style.transition = 'box-shadow 0.3s';
    element.style.borderRadius = '8px';
    
    // Создание подсказки
    const tooltip = document.createElement('div');
    tooltip.id = 'tutorial-tooltip';
    tooltip.style.cssText = `
        position: absolute;
        background: white;
        border: 2px solid #27AE60;
        border-radius: 16px;
        padding: 16px;
        max-width: 280px;
        color: #1A1A1A;
        box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        z-index: 10001;
        animation: fadeIn 0.3s;
        font-size: 14px;
        line-height: 1.5;
    `;
    
    // Позиционирование подсказки
    const rect = element.getBoundingClientRect();
    const isBottom = rect.bottom + 200 < window.innerHeight;
    
    if (isBottom) {
        tooltip.style.top = (rect.bottom + 10) + 'px';
        tooltip.style.left = Math.max(10, Math.min(window.innerWidth - 290, rect.left + rect.width/2 - 140)) + 'px';
    } else {
        tooltip.style.bottom = (window.innerHeight - rect.top + 10) + 'px';
        tooltip.style.left = Math.max(10, Math.min(window.innerWidth - 290, rect.left + rect.width/2 - 140)) + 'px';
    }
    
    tooltip.innerHTML = `
        <div style="font-weight: 600; margin-bottom: 8px; color: #27AE60; font-size: 16px;">
             ${step.title}
        </div>
        <div style="margin-bottom: 16px; color: #4A4A4A;">${step.text}</div>
        <div style="display: flex; justify-content: space-between; gap: 8px;">
            <button class="tutorial-btn" onclick="nextTutorialStep()" 
                style="background: #27AE60; color: white; border: none; border-radius: 20px; padding: 10px 16px; flex: 2; cursor: pointer; font-weight: 500; font-size: 14px;">
                ${currentTutorialStep === tutorialSteps.length - 1 ? ' Завершить' : ' Далее'}
            </button>
            <button class="tutorial-btn" onclick="finishTutorial()" 
                style="background: transparent; color: #6B6B6B; border: 1px solid #DDDDDD; border-radius: 20px; padding: 10px 16px; flex: 1; cursor: pointer; font-weight: 500; font-size: 14px;">
                 Пропустить
            </button>
        </div>
        <div style="text-align: center; margin-top: 8px; color: #9B9B9B; font-size: 12px;">
            Шаг ${currentTutorialStep + 1} из ${tutorialSteps.length}
        </div>
    `;
    
    document.body.appendChild(tooltip);
}

// Следующий шаг
function nextTutorialStep() {
    // Убираем подсветку и подсказку
    if (currentTutorialStep < tutorialSteps.length) {
        const step = tutorialSteps[currentTutorialStep];
        let element = null;
        
        if (step.element.includes(':contains')) {
            const selector = step.element.split(':contains')[0];
            const text = step.element.split('"')[1];
            const elements = document.querySelectorAll(selector);
            for (let el of elements) {
                if (el.textContent.includes(text)) {
                    element = el;
                    break;
                }
            }
        } else {
            element = document.querySelector(step.element);
        }
        
        if (element) {
            element.style.boxShadow = '';
            element.style.zIndex = '';
            element.style.borderRadius = '';
        }
    }
    
    const prevTooltip = document.getElementById('tutorial-tooltip');
    if (prevTooltip) prevTooltip.remove();
    
    currentTutorialStep++;
    showTutorialStep();
}

// Завершение обучения
function finishTutorial() {
    // Убираем все подсветки и подсказки
    tutorialSteps.forEach(step => {
        let element = null;
        
        if (step.element.includes(':contains')) {
            const selector = step.element.split(':contains')[0];
            const text = step.element.split('"')[1];
            const elements = document.querySelectorAll(selector);
            for (let el of elements) {
                if (el.textContent.includes(text)) {
                    element = el;
                    break;
                }
            }
        } else {
            element = document.querySelector(step.element);
        }
        
        if (element) {
            element.style.boxShadow = '';
            element.style.zIndex = '';
            element.style.borderRadius = '';
        }
    });
    
    const tooltip = document.getElementById('tutorial-tooltip');
    if (tooltip) tooltip.remove();
    
    const overlay = document.getElementById('tutorial-overlay');
    if (overlay) overlay.remove();
    
    tutorialActive = false;
    tutorialCompleted = true;
    
    showNotification(' Обучение завершено', 'Вы можете пройти его снова в настройках профиля');
}

// Добавляем CSS для анимации
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

// ===== ФУНКЦИЯ ДЛЯ ФИКСАЦИИ ЦЕНЫ =====
function fixPrice(ticker, price) {
    // Находим акцию
    const stock = stocks.find(s => s.ticker === ticker);
    if (!stock) return;
    
    // Создаем зафиксированный актив
    const fixedAsset = {
        id: Date.now(),
        ticker: ticker,
        name: stock.name,
        fixedPrice: price,
        fixedDate: new Date().toLocaleDateString('ru-RU'),
        currentPrice: price,
        change: 0,
        shares: 10, // Количество акций для примера
        news: stockNews[ticker] || []
    };
    
    // Добавляем в массив зафиксированных активов
    state.fixedAssets.push(fixedAsset);
    
    showNotification(' Актив зафиксирован', 
        `${stock.name} (${ticker}) добавлен в портфель по цене ${price.toFixed(2)} ₽`);
    
    // Обновляем страницу портфеля, если мы на ней
    if (document.querySelector('.nav-item.active')?.dataset.page === 'portfolio') {
        renderPortfolio();
    }
}

// ===== МОДАЛЬНОЕ ОКНО ДЛЯ ПОКУПКИ АКЦИЙ =====
function openBuyModal(ticker, price) {
    const modal = document.getElementById('buyModal') || createBuyModal();
    const stock = stocks.find(s => s.ticker === ticker);
    
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <div class="modal-title"> Покупка ${ticker}</div>
                <button class="modal-close" onclick="closeBuyModal()">×</button>
            </div>
            
            <div class="simulate-card">
                <div style="display: flex; justify-content: space-between; margin-bottom: 16px;">
                    <div>
                        <div class="stock-name" style="font-weight: 600; font-size: 18px;">${stock.name}</div>
                        <div class="stock-ticker" style="color: #6B6B6B;">${stock.ticker}</div>
                    </div>
                    <div style="text-align: right;">
                        <div class="price-small">${price.toFixed(2)} ₽</div>
                        <div class="${stock.change >= 0 ? 'positive' : 'negative'}">${stock.change >= 0 ? '+' : ''}${stock.change}%</div>
                    </div>
                </div>
                
                <div class="simulate-row">
                    <span class="simulate-label">Количество акций</span>
                    <span class="simulate-value">
                        <input type="number" id="buyShares" min="1" max="1000" value="1" 
                               style="width: 80px; background: #F5F5F5; border: 1px solid #DDDDDD; color: #1A1A1A; padding: 8px; border-radius: 8px; text-align: right;">
                    </span>
                </div>
                
                <div class="simulate-row">
                    <span class="simulate-label">Цена за акцию</span>
                    <span class="simulate-value">${price.toFixed(2)} ₽</span>
                </div>
                
                <div class="simulate-row" style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #DDDDDD;">
                    <span class="simulate-label" style="font-weight: 600;">Итого к оплате</span>
                    <span class="simulate-value" style="font-weight: 600; color: var(--sber-green);" id="totalPrice">${price.toFixed(2)} ₽</span>
                </div>
            </div>
            
            <div class="simulate-buttons" style="display: flex; gap: 12px; margin-top: 20px;">
                <button class="action-button" style="flex: 1;" onclick="confirmBuy('${ticker}', ${price})">
                    Подтвердить
                </button>
                <button class="action-button outline" style="flex: 1;" onclick="closeBuyModal()">
                    Отмена
                </button>
            </div>
        </div>
    `;
    
    // Добавляем слушатель для обновления итоговой суммы
    setTimeout(() => {
        const sharesInput = document.getElementById('buyShares');
        if (sharesInput) {
            sharesInput.addEventListener('input', function() {
                const shares = parseInt(this.value) || 1;
                const total = shares * price;
                document.getElementById('totalPrice').innerText = total.toFixed(2) + ' ₽';
            });
        }
    }, 100);
    
    modal.classList.add('show');
}

// ===== ФУНКЦИЯ ДЛЯ СОЗДАНИЯ МОДАЛЬНОГО ОКНА ПОКУПКИ =====
function createBuyModal() {
    const modal = document.createElement('div');
    modal.id = 'buyModal';
    modal.className = 'modal';
    document.body.appendChild(modal);
    return modal;
}

// ===== ФУНКЦИЯ ДЛЯ ЗАКРЫТИЯ МОДАЛЬНОГО ОКНА ПОКУПКИ =====
function closeBuyModal() {
    document.getElementById('buyModal')?.classList.remove('show');
}

// ===== ФУНКЦИЯ ДЛЯ ПОДТВЕРЖДЕНИЯ ПОКУПКИ =====
function confirmBuy(ticker, price) {
    const shares = parseInt(document.getElementById('buyShares').value) || 1;
    const totalPrice = shares * price;
    
    // Находим акцию
    const stock = stocks.find(s => s.ticker === ticker);
    
    // Создаем купленный актив
    const purchasedAsset = {
        id: Date.now(),
        ticker: ticker,
        name: stock.name,
        purchasePrice: price,
        purchaseDate: new Date().toLocaleDateString('ru-RU'),
        currentPrice: price,
        change: 0,
        shares: shares,
        news: stockNews[ticker] || []
    };
    
    // Добавляем в массив купленных активов
    state.purchasedAssets.push(purchasedAsset);
    
    // Обновляем баланс инвестиций (НО НЕ накопительный счет)
    state.balances.investments += totalPrice;
    state.balances.total += totalPrice;
    
    showNotification(' Покупка совершена', 
        `Куплено ${shares} акций ${ticker} на ${totalPrice.toFixed(2)} ₽`);
    
    closeBuyModal();
    
    // Обновляем страницу портфеля, если мы на ней
    if (document.querySelector('.nav-item.active')?.dataset.page === 'portfolio') {
        renderPortfolio();
    }
}

// ===== ФУНКЦИЯ ДЛЯ ПОКАЗА ДЕТАЛЕЙ АКТИВА =====
function showAssetDetails(asset, type) {
    // Создаем модальное окно для деталей актива
    const modal = document.getElementById('assetModal') || createAssetModal();
    
    // Обновляем текущую цену акции
    const currentStock = stocks.find(s => s.ticker === asset.ticker);
    if (currentStock) {
        asset.currentPrice = currentStock.price;
        asset.change = ((asset.currentPrice - (asset.purchasePrice || asset.fixedPrice)) / (asset.purchasePrice || asset.fixedPrice) * 100).toFixed(2);
    }
    
    // Генерируем данные для графика
    const chartData = generateChartData(asset.purchasePrice || asset.fixedPrice, asset.currentPrice);
    
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 380px;">
            <div class="modal-header">
                <div class="modal-title"> ${asset.name} (${asset.ticker})</div>
                <button class="modal-close" onclick="closeAssetModal()">×</button>
            </div>
            
            <div style="padding: 16px 0;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 16px;">
                    <div>
                        <div class="label">Цена ${type === 'fixed' ? 'фиксации' : 'покупки'}</div>
                        <div class="price-small">${(asset.purchasePrice || asset.fixedPrice).toFixed(2)} ₽</div>
                        <div class="label" style="margin-top: 4px;">${asset.purchaseDate || asset.fixedDate}</div>
                    </div>
                    <div style="text-align: right;">
                        <div class="label">Текущая цена</div>
                        <div class="price-small">${asset.currentPrice.toFixed(2)} ₽</div>
                        <div class="${asset.change >= 0 ? 'positive' : 'negative'}" style="margin-top: 4px;">
                            ${asset.change >= 0 ? '+' : ''}${asset.change}%
                        </div>
                    </div>
                </div>
                
                <div style="margin-bottom: 16px;">
                    <div class="label">Количество</div>
                    <div class="price-small">${asset.shares} шт</div>
                </div>
                
                <!-- График -->
                <div class="chart-container">
                    <div class="label" style="margin-bottom: 8px;">Изменение цены</div>
                    <div class="chart-bars">
                        ${chartData.map(point => `
                            <div class="chart-bar">
                                <div class="chart-bar-fill ${point.change >= 0 ? '' : 'negative'}" style="height: ${point.height}px;"></div>
                                <div class="chart-bar-label">${point.label}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <!-- Новости по активу -->
                <div style="margin-top: 24px;">
                    <div class="label" style="margin-bottom: 12px;"> Новости</div>
                    ${asset.news.slice(0, 3).map(news => `
                        <div class="asset-news-item">
                            <div class="asset-news-title">${news.title}</div>
                            <div class="asset-news-meta">
                                <span>${news.source}</span>
                                <span>${news.time}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    modal.classList.add('show');
}

// ===== ФУНКЦИЯ ДЛЯ СОЗДАНИЯ МОДАЛЬНОГО ОКНА АКТИВА =====
function createAssetModal() {
    const modal = document.createElement('div');
    modal.id = 'assetModal';
    modal.className = 'modal';
    document.body.appendChild(modal);
    return modal;
}

// ===== ФУНКЦИЯ ДЛЯ ЗАКРЫТИЯ МОДАЛЬНОГО ОКНА АКТИВА =====
function closeAssetModal() {
    document.getElementById('assetModal')?.classList.remove('show');
}

// ===== ФУНКЦИЯ ДЛЯ ГЕНЕРАЦИИ ДАННЫХ ГРАФИКА =====
function generateChartData(startPrice, currentPrice) {
    // Генерируем 7 точек для графика
    const points = [];
    const change = (currentPrice - startPrice) / startPrice;
    
    for (let i = 0; i < 7; i++) {
        const progress = i / 6;
        // Симулируем изменение цены
        const simulatedPrice = startPrice * (1 + change * progress + (Math.random() - 0.5) * 0.05);
        const pointChange = ((simulatedPrice - startPrice) / startPrice * 100);
        const height = 30 + Math.abs(pointChange) * 2;
        
        points.push({
            label: i === 0 ? 'нач' : i === 6 ? 'тек' : '',
            height: Math.min(80, height),
            change: pointChange
        });
    }
    
    return points;
}

// ===== ФУНКЦИЯ ДЛЯ ОБНОВЛЕНИЯ ЦЕН АКТИВОВ =====
function updateAssetsPrices() {
    // Обновляем зафиксированные активы
    state.fixedAssets.forEach(asset => {
        const currentStock = stocks.find(s => s.ticker === asset.ticker);
        if (currentStock) {
            asset.currentPrice = currentStock.price;
            asset.change = ((asset.currentPrice - asset.fixedPrice) / asset.fixedPrice * 100).toFixed(2);
        }
    });
    
    // Обновляем купленные активы
    state.purchasedAssets.forEach(asset => {
        const currentStock = stocks.find(s => s.ticker === asset.ticker);
        if (currentStock) {
            asset.currentPrice = currentStock.price;
            asset.change = ((asset.currentPrice - asset.purchasePrice) / asset.purchasePrice * 100).toFixed(2);
        }
    });
}

// Рендер главной страницы (ПОИСК ИНСТРУМЕНТОВ)
function renderMain() {
    const content = document.getElementById('content');
    
    content.innerHTML = `
        <!-- Заголовок -->
        <div class="search-header">
            <h1>Поиск инструментов</h1>
            <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M15.5 15.5L19 19M5 11C5 14.3137 7.68629 17 11 17C12.6597 17 14.1621 16.3261 15.2483 15.237C16.3308 14.1515 17 12.654 17 11C17 7.68629 14.3137 5 11 5C7.68629 5 5 7.68629 5 11Z" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
        </div>

        <!-- Стоимость портфеля -->
        <div class="portfolio-value">
            <div class="label">Стоимость портфеля</div>
            <div class="price">${state.portfolio.total.toFixed(2)} ₽</div>
            <div class="change positive">+${state.portfolio.totalChange.toFixed(2)} ₽ · ${state.portfolio.totalChangePercent}% за всё время</div>
            
            <div class="action-buttons">
                <button class="action-button" onclick="showNotification('', 'Покупка')">Купить</button>
                <button class="action-button outline" onclick="showNotification('', 'Заявки')">Заявки</button>
            </div>
        </div>

        <!-- Портфель детально -->
        <div class="portfolio-detail">
            <div class="portfolio-filters" style="display: flex; gap: 16px; padding: 12px 0; border-bottom: 1px solid var(--sber-divider);">
                <span style="color: var(--sber-green); font-weight: 500;">Портфель</span>
                <span style="color: #9B9B9B;">Типы активов</span>
                <span style="color: #9B9B9B;">Отрасли</span>
                <span style="color: #9B9B9B;">Счета</span>
            </div>

            ${state.portfolio.assets.map(asset => `
                <div class="asset-section" style="padding: 16px 0; border-bottom: 1px solid var(--sber-divider);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                        <span style="font-weight: 600; font-size: 16px;">${asset.type}</span>
                        <div style="text-align: right;">
                            <div style="display: flex; align-items: center; gap: 8px;">
                                <span class="positive" style="font-weight: 500;">${asset.percentage}%</span>
                                <span class="price-small">${asset.amount.toFixed(2)} ₽</span>
                            </div>
                            <div style="font-size: 13px; ${asset.change >= 0 ? 'color: var(--sber-green);' : 'color: var(--sber-red);'}">
                                ${asset.change >= 0 ? '+' : ''}${asset.change.toFixed(2)} ₽ · ${asset.changePercent}%
                            </div>
                        </div>
                    </div>

                    ${asset.holdings.map(holding => `
                        <div class="holding-item" style="background: #F9F9F9; border-radius: 12px; padding: 12px; margin-bottom: 8px;">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <div>
                                    <div style="font-weight: 500;">${holding.name}</div>
                                    ${holding.shares ? `<div class="label">${holding.shares} шт. · ${holding.price.toFixed(2)} ₽</div>` : ''}
                                </div>
                                <div style="text-align: right;">
                                    <div class="price-small">${holding.amount.toFixed(2)} ₽</div>
                                    ${holding.change ? `
                                        <div style="font-size: 13px; ${holding.change >= 0 ? 'color: var(--sber-green);' : 'color: var(--sber-red);'}">
                                            ${holding.change >= 0 ? '+' : ''}${holding.change.toFixed(2)} ₽ · ${holding.changePercent}%
                                        </div>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `).join('')}
        </div>
    `;
}

// ===== РЕНДЕР СТРАНИЦЫ ПОРТФЕЛЯ =====
function renderPortfolio() {
    const content = document.getElementById('content');
    
    // Обновляем цены активов
    updateAssetsPrices();
    
    // Состояние меню (по умолчанию показываем все активы)
    const activeTab = localStorage.getItem('portfolioTab') || 'all';
    
    content.innerHTML = `
        <!-- Заголовок -->
        <div class="search-header">
            <h1>Портфель</h1>
        </div>

        <!-- Накопительный счет с подарком -->
        <div class="gift-card">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                        <span class="gift-icon">🎁</span>
                        <span style="font-weight: 600; color: #1A1A1A;">Накопительный счёт</span>
                    </div>
                    <div class="price" style="font-size: 28px;">${state.savingsAccount.balance.toFixed(2)} ₽</div>
                    <div class="label" style="margin-top: 4px;">Подарочные 5000 ₽ зачислены</div>
                </div>
                <div style="font-size: 48px;">💰</div>
            </div>
        </div>

        <!-- Меню для переключения между типами активов -->
        <div style="display: flex; gap: 8px; margin: 20px 0; border-bottom: 1px solid var(--sber-divider); padding-bottom: 8px;">
            <button class="action-button outline" style="flex: 1; padding: 8px; ${activeTab === 'all' ? 'background: var(--sber-green); color: white;' : ''}" onclick="switchPortfolioTab('all')">
                Все
            </button>
            <button class="action-button outline" style="flex: 1; padding: 8px; ${activeTab === 'fixed' ? 'background: var(--sber-green); color: white;' : ''}" onclick="switchPortfolioTab('fixed')">
                 Зафиксированные
            </button>
            <button class="action-button outline" style="flex: 1; padding: 8px; ${activeTab === 'purchased' ? 'background: var(--sber-green); color: white;' : ''}" onclick="switchPortfolioTab('purchased')">
                 Купленные
            </button>
        </div>

        <!-- Зафиксированные активы -->
        ${(activeTab === 'all' || activeTab === 'fixed') ? `
            <div style="margin-top: 16px;">
                <h3 class="section-title"> Зафиксированные активы</h3>
                
                ${state.fixedAssets.length === 0 ? `
                    <div class="empty-state" style="padding: 24px 0;">
                        <div style="font-size: 36px; margin-bottom: 12px;"></div>
                        <div class="description" style="color: #6B6B6B;">
                            Нет зафиксированных активов
                        </div>
                    </div>
                ` : `
                    <div style="display: flex; flex-direction: column; gap: 12px;">
                        ${state.fixedAssets.map(asset => `
                            <div class="fixed-asset-card" onclick="showAssetDetails(${JSON.stringify(asset).replace(/"/g, '&quot;')}, 'fixed')">
                                <div class="fixed-asset-header">
                                    <div>
                                        <span class="fixed-asset-name">${asset.name}</span>
                                        <span class="fixed-asset-ticker">${asset.ticker}</span>
                                    </div>
                                    <div style="text-align: right;">
                                        <div class="fixed-asset-price">${asset.currentPrice.toFixed(2)} ₽</div>
                                        <div class="fixed-asset-change ${asset.change >= 0 ? 'positive' : 'negative'}">
                                            ${asset.change >= 0 ? '+' : ''}${asset.change}%
                                        </div>
                                    </div>
                                </div>
                                <div class="fixed-asset-footer">
                                    <span>Зафиксировано: ${asset.fixedPrice.toFixed(2)} ₽</span>
                                    <span>${asset.shares} шт</span>
                                    <span>${asset.fixedDate}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `}
            </div>
        ` : ''}

        <!-- Купленные активы -->
        ${(activeTab === 'all' || activeTab === 'purchased') ? `
            <div style="margin-top: 24px;">
                <h3 class="section-title"> Купленные активы</h3>
                
                ${state.purchasedAssets.length === 0 ? `
                    <div class="empty-state" style="padding: 24px 0;">
                        <div style="font-size: 36px; margin-bottom: 12px;"></div>
                        <div class="description" style="color: #6B6B6B;">
                            Нет купленных активов
                        </div>
                    </div>
                ` : `
                    <div style="display: flex; flex-direction: column; gap: 12px;">
                        ${state.purchasedAssets.map(asset => `
                            <div class="fixed-asset-card" onclick="showAssetDetails(${JSON.stringify(asset).replace(/"/g, '&quot;')}, 'purchased')">
                                <div class="fixed-asset-header">
                                    <div>
                                        <span class="fixed-asset-name">${asset.name}</span>
                                        <span class="fixed-asset-ticker">${asset.ticker}</span>
                                    </div>
                                    <div style="text-align: right;">
                                        <div class="fixed-asset-price">${asset.currentPrice.toFixed(2)} ₽</div>
                                        <div class="fixed-asset-change ${asset.change >= 0 ? 'positive' : 'negative'}">
                                            ${asset.change >= 0 ? '+' : ''}${asset.change}%
                                        </div>
                                    </div>
                                </div>
                                <div class="fixed-asset-footer">
                                    <span>Куплено: ${asset.purchasePrice.toFixed(2)} ₽</span>
                                    <span>${asset.shares} шт</span>
                                    <span>${asset.purchaseDate}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `}
            </div>
        ` : ''}
    `;
}

// ===== ФУНКЦИЯ ДЛЯ ПЕРЕКЛЮЧЕНИЯ ВКЛАДОК В ПОРТФЕЛЕ =====
function switchPortfolioTab(tab) {
    localStorage.setItem('portfolioTab', tab);
    renderPortfolio();
}

// ===== РЕНДЕР СТРАНИЦЫ РЫНКА =====
function renderMarket() {
    const content = document.getElementById('content');
    
    content.innerHTML = `
        <!-- Заголовок -->
        <div class="search-header">
            <h1>Рынок</h1>
            <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M15.5 15.5L19 19M5 11C5 14.3137 7.68629 17 11 17C12.6597 17 14.1621 16.3261 15.2483 15.237C16.3308 14.1515 17 12.654 17 11C17 7.68629 14.3137 5 11 5C7.68629 5 5 7.68629 5 11Z" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
        </div>

        <!-- На всех счетах -->
        <div class="portfolio-value">
            <div class="label">На всех счетах</div>
            <div class="price">${state.portfolio.total.toFixed(2)} ₽</div>
            <div class="change positive">+${state.portfolio.totalChange.toFixed(2)} ₽ · ${state.portfolio.totalChangePercent}% за всё время</div>
        </div>

        <!-- Диверсифицируйте портфель -->
        <div class="diversify-card">
            <div class="diversify-content">
                <h2 class="diversify-title">Диверсифицируйте портфель</h2>
                <p class="diversify-subtitle">Подборка фондов</p>
                <p class="diversify-description">Готовые стратегии в каждом инструменте</p>
            </div>
        </div>

        <!-- Портфель детально -->
        <div class="portfolio-detail">
            <div class="portfolio-filters" style="display: flex; gap: 16px; padding: 12px 0; border-bottom: 1px solid var(--sber-divider);">
                <span style="color: var(--sber-green); font-weight: 500;">Портфель</span>
                <span style="color: #9B9B9B;">Типы активов</span>
                <span style="color: #9B9B9B;">Отрасли</span>
                <span style="color: #9B9B9B;">Счета</span>
            </div>

            ${state.portfolio.assets.map(asset => `
                <div class="asset-section" style="padding: 16px 0; border-bottom: 1px solid var(--sber-divider);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                        <span style="font-weight: 600; font-size: 16px;">${asset.type}</span>
                        <div style="text-align: right;">
                            <div style="display: flex; align-items: center; gap: 8px;">
                                <span class="positive" style="font-weight: 500;">${asset.percentage}%</span>
                                <span class="price-small">${asset.amount.toFixed(2)} ₽</span>
                            </div>
                            ${asset.change ? `
                                <div style="font-size: 13px; ${asset.change >= 0 ? 'color: var(--sber-green);' : 'color: var(--sber-red);'}">
                                    ${asset.change >= 0 ? '+' : ''}${asset.change.toFixed(2)} ₽ · ${asset.changePercent}%
                                </div>
                            ` : ''}
                        </div>
                    </div>

                    ${asset.holdings.map(holding => `
                        <div class="holding-item" style="background: #F9F9F9; border-radius: 12px; padding: 12px; margin-bottom: 8px;">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <div>
                                    <div style="font-weight: 500;">${holding.name}</div>
                                    ${holding.shares ? `<div class="label">${holding.shares} шт. · ${holding.price.toFixed(2)} ₽</div>` : ''}
                                </div>
                                <div style="text-align: right;">
                                    <div class="price-small">${holding.amount.toFixed(2)} ₽</div>
                                    ${holding.change ? `
                                        <div style="font-size: 13px; ${holding.change >= 0 ? 'color: var(--sber-green);' : 'color: var(--sber-red);'}">
                                            ${holding.change >= 0 ? '+' : ''}${holding.change.toFixed(2)} ₽ · ${holding.changePercent}%
                                        </div>
                                    ` : ''}
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `).join('')}
        </div>

        <!-- Все инструменты -->
        <div class="instruments-section">
            <h3 class="section-title">Все инструменты</h3>
            
            <div class="instruments-grid">
                <div class="instrument-item" onclick="showNotification('', 'Фьючерсы')">
                    <span class="instrument-name">Фьючерсы</span>
                </div>
                <div class="instrument-item" onclick="showNotification('', 'Акции')">
                    <span class="instrument-name">Акции</span>
                </div>
                <div class="instrument-item" onclick="showNotification('', 'Облигации')">
                    <span class="instrument-name">Облигации</span>
                </div>
                <div class="instrument-item" onclick="showNotification('', 'Фонды')">
                    <span class="instrument-name">Фонды</span>
                </div>
                <div class="instrument-item" onclick="showNotification('', 'Валюта')">
                    <span class="instrument-name">Валюта</span>
                </div>
            </div>
        </div>

        <!-- Рекомендуем добавить -->
        <div class="recommendations">
            <h3 class="section-title">Рекомендуем добавить:</h3>
            
            ${stocks.slice(0, 3).map(stock => `
                <div class="stock-card" style="flex-direction: column; align-items: stretch; padding: 16px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                        <div>
                            <div style="font-weight: 600; font-size: 16px;">${stock.name}</div>
                            <div style="color: #6B6B6B; font-size: 12px;">${stock.ticker}</div>
                        </div>
                        <div style="text-align: right;">
                            <div style="font-weight: 500; font-size: 16px;">${stock.price.toFixed(2)} ₽</div>
                            <div style="font-size: 13px; ${stock.change >= 0 ? 'color: #27AE60;' : 'color: #EB5757;'}">
                                ${stock.change >= 0 ? '+' : ''}${stock.change}%
                            </div>
                        </div>
                    </div>
                    
                    <div style="display: flex; gap: 8px;">
                        <!-- Синяя кнопка Зафиксировать -->
                        <button class="action-button" style="flex: 1; background: #336FEE;" onclick="fixPrice('${stock.ticker}', ${stock.price})">
                             Зафиксировать
                        </button>
                        <!-- Зеленая кнопка Купить (открывает модалку) -->
                        <button class="action-button" style="flex: 1;" onclick="openBuyModal('${stock.ticker}', ${stock.price})">
                             Купить
                        </button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// ===== РЕНДЕР СТРАНИЦЫ ПРОФИЛЯ =====
function renderProfile() {
    const content = document.getElementById('content');
    
    // Ачивки для отображения
    const unclaimed = achievements.filter(a => a.unlocked && !a.claimed);
    const completed = achievements.filter(a => a.claimed);
    
    content.innerHTML = `
        <div style="text-align: center; margin: 30px 0;">
            <div style="font-size: 64px; margin-bottom: 16px; background: #F5F5F5; width: 100px; height: 100px; border-radius: 50px; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px;">
                👤
            </div>
            <h2>${state.user.name}</h2>
            <div class="label" style="color: var(--sber-green);">${state.user.status}</div>
        </div>
        
        <!-- БЛОК АЧИВОК -->
        <div class="achievements-section" style="margin: 20px 0;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <h3 class="section-title"> ДОСТИЖЕНИЯ</h3>
                <span class="label">${unclaimed.length} новых</span>
            </div>
            
            ${unclaimed.map(ach => {
                const stock = stocks.find(s => s.ticker === ach.reward);
                const rewardText = stock ? 
                    `${ach.rewardAmount} акций ${stock.ticker}` : 
                    `${ach.rewardAmount} акций ${ach.reward}`;
                
                return `
                <div class="achievement-card claimable" style="background: #F9F9F9; border-radius: 12px; padding: 16px; margin-bottom: 12px; border: 1px solid var(--sber-green);">
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <div style="font-size: 32px; width: 48px; height: 48px; background: #E8F5E9; border-radius: 24px; display: flex; align-items: center; justify-content: center;">
                            ${ach.icon}
                        </div>
                        <div style="flex: 1;">
                            <div style="font-weight: 600; margin-bottom: 4px;">${ach.title}</div>
                            <div class="label" style="margin-bottom: 4px;">${ach.desc}</div>
                            <div style="color: var(--sber-green); font-weight: 500;"> ${rewardText}</div>
                        </div>
                        <button class="action-button" style="width: auto; padding: 8px 16px;" onclick="claimReward(${ach.id})">
                            Забрать
                        </button>
                    </div>
                </div>
            `}).join('')}
            
            ${completed.map(ach => {
                const stock = stocks.find(s => s.ticker === ach.reward);
                const rewardText = stock ? 
                    `${ach.rewardAmount} акций ${stock.ticker}` : 
                    `${ach.rewardAmount} акций ${ach.reward}`;
                
                return `
                <div class="achievement-card completed" style="background: #F5F5F5; border-radius: 12px; padding: 16px; margin-bottom: 12px; opacity: 0.7;">
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <div style="font-size: 32px; width: 48px; height: 48px; background: #EDEDED; border-radius: 24px; display: flex; align-items: center; justify-content: center;">
                            ${ach.icon}
                        </div>
                        <div style="flex: 1;">
                            <div style="font-weight: 600; margin-bottom: 4px;">${ach.title}</div>
                            <div class="label" style="margin-bottom: 4px;">${ach.desc}</div>
                            <div style="color: #9B9B9B;">✓ Получено: ${rewardText}</div>
                        </div>
                    </div>
                </div>
            `}).join('')}
        </div>
        
        <!-- Индикатор безопасного режима -->
        <div class="card" style="margin-bottom: 20px; background: ${safeMode.enabled ? '#E8F5E9' : '#F5F5F5'}; border: 1px solid ${safeMode.enabled ? 'var(--sber-green)' : 'var(--sber-divider)'}; border-radius: 12px; padding: 16px;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <div style="font-weight: 600;"> Безопасный режим</div>
                    <div class="label">${safeMode.enabled ? 'Активен - защита включена' : 'Отключен - вы управляете рисками'}</div>
                </div>
                <button class="action-button" style="width: auto; padding: 8px 16px; background: ${safeMode.enabled ? '#EB5757' : 'var(--sber-green)'};" 
                        onclick="toggleSafeMode()">
                    ${safeMode.enabled ? 'Выключить' : 'Включить'}
                </button>
            </div>
        </div>
        
        <!-- Настройки безопасного режима -->
        ${safeMode.enabled ? `
            <div class="card" style="border-radius: 12px; padding: 16px; margin-bottom: 20px; border: 1px solid var(--sber-divider);">
                <h4 style="margin-bottom: 15px;"> Настройки защиты</h4>
                
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                    <div>
                        <div>Авто-стоп-лосс</div>
                        <div class="label">Автоматически устанавливать защиту</div>
                    </div>
                    <label class="switch">
                        <input type="checkbox" ${safeMode.autoStopLoss ? 'checked' : ''} 
                               onchange="updateSafeModeSetting('autoStopLoss', this.checked)">
                        <span class="slider"></span>
                    </label>
                </div>
                
                <div style="margin-bottom: 12px;">
                    <div style="display: flex; justify-content: space-between;">
                        <div>Уровень стоп-лосса</div>
                        <div class="label">${safeMode.stopLossPercent}%</div>
                    </div>
                    <input type="range" min="1" max="15" value="${safeMode.stopLossPercent}" 
                           onchange="updateSafeModeSetting('stopLossPercent', this.value)"
                           style="width: 100%; margin-top: 8px;">
                </div>
                
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                    <div>
                        <div>Диверсификация</div>
                        <div class="label">Не более ${safeMode.maxPerStock}% в одну акцию</div>
                    </div>
                    <label class="switch">
                        <input type="checkbox" ${safeMode.diversifyEnabled ? 'checked' : ''} 
                               onchange="updateSafeModeSetting('diversifyEnabled', this.checked)">
                        <span class="slider"></span>
                    </label>
                </div>
                
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <div>Уведомления</div>
                        <div class="label">Оповещения о срабатывании</div>
                    </div>
                    <label class="switch">
                        <input type="checkbox" ${safeMode.notificationsEnabled ? 'checked' : ''} 
                               onchange="updateSafeModeSetting('notificationsEnabled', this.checked)">
                        <span class="slider"></span>
                    </label>
                </div>
            </div>
        ` : ''}
        
        <!-- Основная информация -->
        <div class="card" style="border-radius: 12px; padding: 16px; margin-bottom: 16px; border: 1px solid var(--sber-divider);">
            <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                <span class="label">СТАТУС</span>
                <span class="positive">Активен</span>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 12px;">
                <span class="label">СЧЁТ</span>
                <span>${state.user.account}</span>
            </div>
            <div style="display: flex; justify-content: space-between;">
                <span class="label">ТАРИФ</span>
                <span class="positive">${state.user.tariff}</span>
            </div>
        </div>

        <!-- Меню -->
        <div class="menu-item" onclick="showNotification('', 'Настройки')" style="display: flex; justify-content: space-between; padding: 16px 0; border-bottom: 1px solid var(--sber-divider); cursor: pointer;">
            <span> Настройки</span>
            <span class="label">→</span>
        </div>

        <div class="menu-item" onclick="showNotification('', 'У вас 3 новых уведомления')" style="display: flex; justify-content: space-between; padding: 16px 0; border-bottom: 1px solid var(--sber-divider); cursor: pointer;">
            <span> Уведомления</span>
            <span class="label">${state.user.notifications} новых →</span>
        </div>

        <div class="menu-item" onclick="showNotification('', 'Безопасность')" style="display: flex; justify-content: space-between; padding: 16px 0; border-bottom: 1px solid var(--sber-divider); cursor: pointer;">
            <span> Безопасность</span>
            <span class="label">→</span>
        </div>

        <div class="menu-item" onclick="showNotification('', 'Поддержка')" style="display: flex; justify-content: space-between; padding: 16px 0; border-bottom: 1px solid var(--sber-divider); cursor: pointer;">
            <span> Поддержка</span>
            <span class="label">→</span>
        </div>
        
        <div class="menu-item" onclick="startTutorial()" style="display: flex; justify-content: space-between; padding: 16px 0; border-bottom: 1px solid var(--sber-divider); cursor: pointer;">
            <span> Обучение</span>
            <span class="label">→</span>
        </div>
        
        <div class="menu-item" onclick="showNotification('', 'Выход')" style="display: flex; justify-content: space-between; padding: 16px 0; margin-top: 20px; cursor: pointer;">
            <span style="color: #EB5757;"> Выйти</span>
            <span class="label">→</span>
        </div>

        <div class="label" style="text-align: center; margin: 30px 0;">
            ВЕРСИЯ 1.0.0
        </div>
    `;
}

// ===== РЕНДЕР СТРАНИЦЫ НОВОСТЕЙ =====
function renderNews() {
    const content = document.getElementById('content');
    
    // Собираем все новости из всех акций в один массив
    const allNews = [];
    for (let ticker in stockNews) {
        stockNews[ticker].forEach(news => {
            allNews.push({
                ...news,
                ticker: ticker
            });
        });
    }
    
    // Сортируем по времени
    allNews.sort((a, b) => {
        if (a.time.includes('час') && !b.time.includes('час')) return -1;
        if (!a.time.includes('час') && b.time.includes('час')) return 1;
        return 0;
    });
    
    content.innerHTML = `
        <!-- Заголовок -->
        <div class="search-header">
            <h1>Новости</h1>
            <svg class="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M15.5 15.5L19 19M5 11C5 14.3137 7.68629 17 11 17C12.6597 17 14.1621 16.3261 15.2483 15.237C16.3308 14.1515 17 12.654 17 11C17 7.68629 14.3137 5 11 5C7.68629 5 5 7.68629 5 11Z" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
        </div>

        <!-- Главная новость -->
        <div class="main-news-card" onclick="showNotification('', '${allNews[0]?.title || 'Новость'}')">
            <h2 class="main-news-title">${allNews[0]?.title || 'Российские акции немного подешевели'}</h2>
            <p class="main-news-description">${allNews[0]?.summary || 'К середине четверга индекс МосБиржи снизился на 0,3% до уровня ниже 3 240 пунктов.'}</p>
            <div class="news-meta">
                <span class="news-source">${allNews[0]?.source || 'РБК'}</span>
                <span class="news-time">${allNews[0]?.time || '2 часа назад'}</span>
            </div>
        </div>

        <!-- Лента новостей -->
        <div class="news-feed">
            ${allNews.slice(1).map(news => `
                <div class="news-feed-item" onclick="showNotification('', '${news.title}')">
                    <div class="news-feed-header">
                        <span class="news-feed-source">${news.source}</span>
                        <span class="news-feed-time">${news.time}</span>
                    </div>
                    <p class="news-feed-title">${news.title}</p>
                    <div class="news-feed-tags">
                        <span class="tag ${news.impact}">${news.ticker}</span>
                        <span class="tag ${news.impact}">${news.impact === 'positive' ? '▲' : news.impact === 'negative' ? '▼' : '●'}</span>
                    </div>
                </div>
            `).join('')}
        </div>

        <!-- Загрузить еще -->
        <div class="load-more" onclick="showNotification('', 'Загрузка новостей')">
            <span>Показать еще</span>
        </div>
    `;
}

// ===== РЕНДЕР СТРАНИЦЫ ПОМОЩИ =====
function renderHelp() {
    const content = document.getElementById('content');
    
    content.innerHTML = `
        <!-- Заголовок -->
        <div class="search-header">
            <h1>Помощь</h1>
        </div>

        <!-- Поиск по помощи -->
        <div class="help-search" onclick="showNotification('', 'Поиск по помощи')">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#9B9B9B">
                <path d="M13 13L17 17M9 13C5.68629 13 3 10.3137 3 7C3 3.68629 5.68629 1 9 1C12.3137 1 15 3.68629 15 7C15 10.3137 12.3137 13 9 13Z" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <span style="color: #9B9B9B; margin-left: 8px;">Как мы можем помочь?</span>
        </div>

        <!-- Часто задаваемые вопросы -->
        <div class="help-section">
            <h3 class="help-section-title">Часто задаваемые вопросы</h3>
            
            <div class="faq-item" onclick="showNotification('', 'FAQ: Как купить акции?')">
                <div class="faq-question">
                    <span>Как купить акции?</span>
                    <span class="faq-icon">+</span>
                </div>
            </div>
            
            <div class="faq-item" onclick="showNotification('', 'FAQ: Что такое стоп-лосс?')">
                <div class="faq-question">
                    <span>Что такое стоп-лосс?</span>
                    <span class="faq-icon">+</span>
                </div>
            </div>
            
            <div class="faq-item" onclick="showNotification('', 'FAQ: Как вывести деньги?')">
                <div class="faq-question">
                    <span>Как вывести деньги?</span>
                    <span class="faq-icon">+</span>
                </div>
            </div>
            
            <div class="faq-item" onclick="showNotification('', 'FAQ: Что такое безопасный режим?')">
                <div class="faq-question">
                    <span>Что такое безопасный режим?</span>
                    <span class="faq-icon">+</span>
                </div>
            </div>
        </div>

        <!-- Контакты поддержки -->
        <div class="help-section">
            <h3 class="help-section-title">Связаться с нами</h3>
            
            <div class="contact-item" onclick="showNotification('', 'Чат с поддержкой')">
                <div class="contact-icon">💬</div>
                <div class="contact-info">
                    <div class="contact-title">Чат с поддержкой</div>
                    <div class="contact-description">Ответим за 5 минут</div>
                </div>
                <span class="contact-arrow">→</span>
            </div>
            
            <div class="contact-item" onclick="showNotification('', 'Звонок')">
                <div class="contact-icon">📞</div>
                <div class="contact-info">
                    <div class="contact-title">Звонок</div>
                    <div class="contact-description">Бесплатно по России</div>
                </div>
                <span class="contact-arrow">→</span>
            </div>
        </div>

        <!-- Обучение -->
        <div class="help-section">
            <h3 class="help-section-title">Обучение</h3>
            
            <div class="course-item" onclick="startTutorial()">
                <div class="course-icon">🎓</div>
                <div class="course-info">
                    <div class="course-title">Для начинающих</div>
                    <div class="course-description">Основы инвестирования за 5 минут</div>
                </div>
                <span class="course-arrow">→</span>
            </div>
        </div>

        <!-- Версия приложения -->
        <div class="app-version">
            <span class="label">Версия 2.0.0</span>
        </div>
    `;
}

// Функция для обновления настроек безопасного режима
function updateSafeModeSetting(setting, value) {
    safeMode[setting] = value;
    renderProfile();
}

// Переключение безопасного режима
function toggleSafeMode() {
    safeMode.enabled = !safeMode.enabled;
    renderProfile();
}

// Навигация (6 вкладок)
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        this.classList.add('active');
        
        const page = this.dataset.page;
        
        switch(page) {
            case 'main':
                renderMain();
                break;
            case 'portfolio':
                renderPortfolio();
                break;
            case 'market':
                renderMarket();
                break;
            case 'news':
                renderNews();
                break;
            case 'help':
                renderHelp();
                break;
            case 'profile':
                renderProfile();
                break;
        }
    });
});

// Симуляция изменения цен (для обновления активов)
setInterval(() => {
    stocks.forEach(stock => {
        const change = (Math.random() - 0.5) * 4;
        stock.price = stock.price * (1 + change/100);
        stock.change = parseFloat((stock.change + change/100).toFixed(1));
    });
    
    // Обновляем цены активов
    updateAssetsPrices();
    
    // Если мы на странице портфеля, обновляем её
    if (document.querySelector('.nav-item.active')?.dataset.page === 'portfolio') {
        renderPortfolio();
    }
}, 10000); // Каждые 10 секунд

// Старт
renderMain();

// Проверка первого запуска и запуск обучения
setTimeout(() => {
    startTutorial();
}, 1000);

// Уведомление о наградах
setTimeout(() => {
    const count = achievements.filter(a => a.unlocked && !a.claimed).length;
    if (count > 0) showNotification(' Награды!', `У вас ${count} неполученных ачивок`);
}, 1500);

// Делаем функции глобальными для доступа из onclick
window.fixPrice = fixPrice;
window.openBuyModal = openBuyModal;
window.closeBuyModal = closeBuyModal;
window.confirmBuy = confirmBuy;
window.startTutorial = startTutorial;
window.toggleSafeMode = toggleSafeMode;
window.updateSafeModeSetting = updateSafeModeSetting;
window.claimReward = claimReward;
window.showNotification = showNotification;
window.showAssetDetails = showAssetDetails;
window.closeAssetModal = closeAssetModal;
window.switchPortfolioTab = switchPortfolioTab;
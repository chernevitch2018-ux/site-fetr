if (localStorage.getItem('felt-theme') === 'light') document.documentElement.classList.add('theme-light');

const PALETTE = [
    ['white','Белый','#F8F7F4'],['yellow','Жёлтый','#FFD426'],['orange','Оранжевый','#F57921'],
    ['red','Красный','#D9232E'],['pink','Розовый','#F28CB1'],['purple','Фиолетовый','#8B5CF6'],
    ['blue','Синий','#1D6FE0'],['green','Зелёный','#4CAF36'],['brown','Коричневый','#6B3E26'],
    ['gray','Серый','#7D828A'],['black','Чёрный','#1E1E22']
];

const ITEMS = [
    ['Пушин','images/пушин с сердечком.png',['gray','pink','white']],
    ['Человек-Паук','images/человек паук.png',['red','black','white']],
    ['Кит','images/кит.jpg',['blue','white','black']],
    ['Нян-кэт','images/нян кэт.png',['gray','pink','brown','red','orange','yellow','green','blue','purple']],
    ['Паучек','images/паучек.jpg',['black','white','gray']],
    ['Летучая мышка','images/летучая мышка.jpg',['gray','black']],
    ['Барашек','images/барашек.jpg',['white','black']],
    ['Котик','images/котик.jpg',['pink','black']],
    ['Котик','images/милый котик.jpg',['white','brown','black']],
    ['Котик','images/и еще котик.jpg',['green','brown']],
    ['Разноцветные котики','images/котики.png',['pink','red','orange','yellow','green','blue','purple','gray']],
    ['Котик','images/еще котик.jpg',['white','orange','black']],
    ['Свинка','images/свин.jpg',['green','white','black']],
    ['Пикачу','images/пикачу.jpg',['yellow','brown','pink','black']],
    ['Лисичка','images/лисичка.jpg',['orange','white','black']],
    ['Цыпленок','images/цыпленок.jpg',['yellow','orange','black']],
    ['Фуглеры','images/фуглеры.jpg',['pink','black']],
    ['Санрио','images/санрио.jpg',['pink','white','yellow','black']],
    ['Зайчик','images/зайчик.png',['pink','black']],
    ['Мышата','images/мышата.jpg',['gray','black']],
    ['Лягушонок','images/лягушенрок.jpg',['green','white','pink','black']],
    ['Кактус','images/кактус.jpg',['green','orange','black']],
    ['Звездочки','images/звездочки.jpg',['blue','pink','green','black']],
    ['Мухоморчик','images/мухоморчик.jpg',['red','white','black']],
    ['Печенька','images/печенька.jpg',['brown','pink','black']],
    ['Черепашка','images/черепашка.jpg',['brown','green','white']],
    ['Тюленьчик','images/тюленчик.jpg',['gray','white','black']],
    ['Ежик','images/ежик.jpg',['brown','white','orange','black']],
    ['Бегемотик','images/бегемотик.jpg',['gray','white','black']],
    ['Розовая свинка','images/розовая свинка.jpg',['pink','brown']]
];

const map = Object.fromEntries(PALETTE.map(([id, name, hex]) => [id, { name, hex }]));
const pt = (r, a) => [120 + r * Math.cos(a), 120 + r * Math.sin(a)].map(n => n.toFixed(1));
const step = Math.PI * 2 / PALETTE.length;

sectors.innerHTML = PALETTE.map(([id, , hex], i) => {
    const a1 = i * step - Math.PI / 2 - step / 2, a2 = a1 + step;
    const [x1, y1] = pt(56, a1), [x2, y2] = pt(56, a2), [x3, y3] = pt(102, a2), [x4, y4] = pt(102, a1);
    return `<path class="sector" data-c="${id}" fill="${hex}" d="M${x1} ${y1}A56 56 0 0 1 ${x2} ${y2}L${x3} ${y3}A102 102 0 0 0 ${x4} ${y4}Z"/>`;
}).join('');

grid.innerHTML = ITEMS.map(([name, img, cols], i) => `
    <article class="item-card" data-c="${cols.join(' ')}">
        <div class="item-head">
            <div class="item-colors">${cols.map(c => `<i style="--c:${map[c].hex}" title="${map[c].name}"></i>`).join('')}</div>
            <span class="item-num">/${String(i + 1).padStart(2, '0')}</span>
        </div>
        <div class="item-img"><img src="${img}" alt="" loading="lazy" onerror="this.hidden=true"></div>
        <div class="item-meta"><h2>${name}</h2></div>
    </article>`).join('');

const sel = new Set(), cards = [...grid.children];

function update() {
    const has = sel.size > 0;
    wheelWrap.classList.toggle('has-selection', has);
    resetBtn.classList.toggle('active', !has);
    resetBtn.textContent = has ? 'Сброс' : 'Все';
    if (!has) {
        wheelLabel.textContent = 'Отметьте цвета фетра, которые у вас есть';
        title.innerHTML = 'Мягкие<br>Формы Из<br>Фетра';
        cards.forEach(c => c.hidden = false);
        emptyMsg.hidden = true;
        cnt.textContent = `Всего: ${cards.length}`;
        return;
    }
    wheelLabel.textContent = `В наличии: ${[...sel].map(c => map[c].name).join(', ')}`;
    title.innerHTML = 'Можно Сшить<br>Из Ваших<br>Цветов';
    let n = 0;
    cards.forEach(el => {
        const ok = el.dataset.c.split(' ').every(c => sel.has(c));
        el.hidden = !ok;
        if (ok) n++;
    });
    emptyMsg.hidden = n > 0;
    cnt.textContent = `Доступно: ${n}`;
}

sectors.onclick = e => {
    const s = e.target.closest('.sector');
    if (!s) return;
    const c = s.dataset.c;
    sel.has(c) ? sel.delete(c) : sel.add(c);
    s.classList.toggle('active');
    update();
};

resetBtn.onclick = () => {
    sel.clear();
    sectors.querySelectorAll('.active').forEach(s => s.classList.remove('active'));
    update();
};

paw.onclick = () => localStorage.setItem('felt-theme', document.documentElement.classList.toggle('theme-light') ? 'light' : 'dark');

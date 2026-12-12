import { LevelArt, Portrait } from './ui/artwork';
import { canOpenFinal, countRegionalCases, type Progress } from './game';
import { historyRatioCaption, REGION_COUNT } from './data/real/study';
import { AVAILABLE_LEVELS, FINAL_LEVEL } from './config';
import { Button, Document, Icon } from './ui/components';
export function Title({ onStart }: { onStart: () => void }) {
  return <section class="title-layout">
    <div class="title-copy">
      <div class="eyebrow brass"><span class="tiny-line"/>Учебный архив · Дело № 003</div>
      <p class="title-trainer-label">Онлайн-тренажёр для закрепления знаний</p>
      <h1>Инспектор<br/><em>труда.</em></h1>
      <p class="title-lead">Дело о минимальной зарплате</p>
      <p class="title-description">У каждой цифры есть основание.<br/>Изучите документы, проверьте расчёты<br class="desktop-break"/> и защитите право на оплату труда.</p>
      <p class="title-base-rule">Берите за базу региональный минимум, если он выше МРОТ и распространяется на работодателя.</p>
      <Button onClick={onStart}>Начать дело<Icon name="arrow"/></Button>
      <div class="title-meta"><span>5 модулей</span><span>Прогресс сохраняется</span></div>
      <div class="title-footnote"><span>03 / 05</span><p>Пять модулей: от истории МРОТ<br/>до итогового акта проверки.</p></div>
    </div>
    <div class="hero-art" role="img" aria-label="Раскрытое дело на сукне стола под светом зелёной лампы">
      <div class="film-case">
        <img class="film-case-art" src={`${import.meta.env.BASE_URL}assets/open-case.svg`} width="900" height="620" alt=""/>
        <div class="folio-cover"><span class="eyebrow">Отдел проверки<br/>заработной платы</span><div>ДЕЛО<br/><strong>003</strong></div><p>Личный состав<br/>Учебный архив</p></div>
        <div class="folio-page"><div class="eyebrow">Форма 03 / № 001</div><h2>Карточки<br/>работников</h2><div class="folio-profile"><Portrait index={0}/><p>Вера<br/>Соколова<small>Специалист<br/>по снабжению</small></p></div><div class="folio-lines"/><span class="eyebrow">К проверке · 5 документов</span></div>
      </div>
    </div>
  </section>;
}
const levelNames = ['История МРОТ и прожиточного минимума', 'Карта минимумов', 'Карточки работников', 'Аудит ведомости', 'Дело № 001'];
const levelDescriptions = [
  'Как менялась минимальная оплата труда', 'Как выбрать применимый минимум', 'Проверьте оплату пяти работников',
  'Найдите ошибку в чужом расчёте', 'Составьте итоговый акт проверки',
];
const moduleSkills = [
  'Модуль 1. Закрепляет: чтение исторических вех МРОТ и ПМ. Методические указания: часть 2, п. 2.1–2.4',
  'Модуль 2. Закрепляет: выбор применимого минимума и расчёт доплаты по регионам. Методические указания: часть 1, п. 1.2; часть 4, п. 4.1–4.2; часть 5, п. 5.1',
  'Модуль 3. Закрепляет: проверка оплаты работника и расчёт недоплаты. Методические указания: часть 1, п. 1.2–1.3; часть 4, п. 4.1; часть 5, п. 5.1, 5.4',
  'Модуль 4. Закрепляет: поиск и исправление ошибок в чужом расчёте. Методические указания: часть 5, п. 5.2 и раздел по типу ошибки',
  'Итоговое задание. Закрепляет: самостоятельная проверка ведомости и оформление акта. Методические указания: части 1 и 4',
];
export function Levels({ progress, onHistory, onMap, onStart, onStartAudit, onStartFinal }: {
  progress: Progress; onHistory: () => void; onMap: () => void; onStart: () => void; onStartAudit: () => void; onStartFinal: () => void;
}) {
  const { audit, run, final } = progress;
  const finalOpen = canOpenFinal(progress);
  const openCount = AVAILABLE_LEVELS.length - (finalOpen ? 0 : 1);
  const audited = audit.cards.filter(card => card.answered).length;
  const auditStarted = audit.cards.some(card => card.step !== 'row' || card.attempts || card.hint);
  const regionalDone = progress.completed.includes(2);
  return <section class="levels-screen">
    <div class="eyebrow brass">Каталог практических дел</div>
    <div class="section-heading"><h1>Архив дел</h1><span class="catalog-count">{String(openCount).padStart(2, '0')} / 05 ДОСТУПНО</span></div>
    <p class="intro">Сравните исторические вехи, проверьте дела из методических указаний и примените расчёт в учебных ведомостях.</p>
    <div class="levels-grid">{levelNames.map((name, i) => {
      const level = i + 1;
      const open = AVAILABLE_LEVELS.includes(level) && (level !== FINAL_LEVEL || finalOpen);
      return <article class={'level-card' + (open ? ' level-card--open' : '')} key={name}>
        <div class="level-card-top"><span class="level-number">{String(i + 1).padStart(2, '0')}</span>
          <span class="eyebrow">{i === 4 ? 'Итоговое задание' : 'Модуль ' + (i + 1)}</span>{!open && <Icon name="lock" size={19}/>}</div>
        <div class="level-file-icon" aria-hidden="true"><LevelArt index={i}/></div>
        <h2>{name}</h2><p>{levelDescriptions[i]}</p>
        <p class="level-skill">{moduleSkills[i]}</p>
        {i === 0 && <>
          <div class="level-open-meta"><span>6 заданий · 2–3 минуты</span>{progress.completed.includes(1) && <span>Модуль пройден</span>}</div>
          <Button onClick={onHistory}>Открыть шкалу<Icon name="arrow"/></Button>
        </>}
        {i === 1 && <>
          <div class="level-open-meta">
            <span>{regionalDone ? 'Пройдено' : `${countRegionalCases(progress)} / ${REGION_COUNT} дел к зачёту`}</span>
          </div>
          {regionalDone ? <span class="level-achievement">Модуль пройден</span>
            : <p class="level-next">После зачёта откроются все 10 дел для практики.</p>}
          <Button onClick={onMap}>Открыть карту<Icon name="arrow"/></Button>
        </>}
        {i === 2 && <>
          <div class="level-open-meta"><span>5 карточек · ≈ 5 минут</span><span>{progress.completed.includes(3) ? 'ПРОЙДЕНО' : 'Учебные данные'}</span></div>
          <Button onClick={onStart}>{run.completed ? 'Результат проверки' : run.cards.some(c => c.attempts || c.answered) ? 'Продолжить проверку' : 'Открыть дело'}<Icon name="arrow"/></Button>
        </>}
        {i === 3 && <>
          <div class="level-open-meta"><span>5 листов · ≈ 4 минуты</span><span aria-label={'Проверено ' + audited + ' из 5 листов'}>{audited}/5</span></div>
          <Button onClick={onStartAudit}>{audit.completed ? 'Результат аудита' : auditStarted ? 'Продолжить аудит' : 'Открыть ведомость'}<Icon name="arrow"/></Button>
        </>}
        {level === FINAL_LEVEL && open && <>
          <div class="level-open-meta"><span>4 работника · ≈ 4 минуты</span><span>{final.act ? 'ПРОЙДЕНО' : 'Итоговое задание'}</span></div>
          <Button onClick={onStartFinal}>{final.act ? 'Открыть акт проверки' : final.attempts || final.draft.base ? 'Продолжить дело № 001' : 'Открыть дело № 001'}<Icon name="arrow"/></Button>
        </>}
        {!open && <span class="locked-note">{level === FINAL_LEVEL ? 'Сначала выполните модули 3 и 4' : 'Будет доступно позже'}</span>}
      </article>;
    })}</div>
    <div class="archive-note"><Icon name="info" size={20}/><p>Модули 1–2 используют данные методических указаний. Модули 3–4 и итоговое задание используют вымышленные дела.</p></div>
  </section>;
}
export function About({ onReset }: { onReset: () => void }) { return <section class="about-screen"><div class="eyebrow brass">Паспорт проекта</div><h1>О тренажёре и источники</h1><p class="intro">Учимся внимательно читать документы и проверять расчёты минимальной оплаты труда.</p><Document class="about-document"><span class="eyebrow">Важно перед началом</span><h2>Это учебный архив.</h2><p>Модули 1–2 используют реальные данные методических указаний. Исторические значения МРОТ и ПМ взяты из части 2. {historyRatioCaption}. Региональные условия и минимумы относятся к вариантам сквозной задачи на октябрь 2026 года. Модули 3–4 и итоговое задание используют вымышленных работников, организации, регионы и суммы.</p><h3>Основание расчёта</h3><p>На полную ставку M = B × (k + s). Минимум на долю ставки равен M × q. В W входят оклад с учётом ставки и ежемесячные премии. Доплата равна max(0; B × q − W) × (k + s). Денежные суммы показываются до копейки. Промежуточные значения сохраняют точными, половина копейки округляется вверх.</p><p class="todo-note">Региональный минимум выбирают как базу, если он выше МРОТ и распространяется на работодателя.</p><h3>Баллы</h3><p>Первая попытка: +100. Исправление после первой ошибки с короткой обратной связью: +70. Открытая подсказка или разбор после повторной ошибки: +50. Три карточки или ведомости подряд без ошибок и подсказок: ещё +50. Прогресс и настройки сохраняются только в этом браузере.</p><p>Итоговое задание открывается после модулей 3 и 4. Завершение всех пяти модулей даёт ещё 150 баллов.</p><h3>Материалы и авторство</h3><p>Основа — ТЗ «Инспектор труда», версия 1. <a href={import.meta.env.BASE_URL + 'method-v5.html'}>Выдержки из методических указаний</a> доступны без интернета.</p><p>Шрифты Source Serif 4, Golos Text и IBM Plex Mono — SIL Open Font License 1.1. Они хранятся локально. Рисунки, иконки и бумажные фактуры созданы для проекта в CSS/SVG. Звуковые эффекты и тихий фоновый аккорд синтезируются через Web Audio. Чужие изображения в тренажёре не используются.</p><h3>Лица учебного архива</h3><p>Шесть оригинальных вымышленных профилей. Портреты сгенерированы ИИ в манере дуотонной гравюры и не изображают реальных людей.</p><div class="portrait-catalog">{Array.from({ length: 6 }, (_, index) => <Portrait key={index} index={index}/>)}</div><h3>Без интернета</h3><p>После полной первой загрузки приложение сохраняется на устройстве. Дождитесь отметки «Архив доступен без интернета» внизу страницы. Музыка по умолчанию выключена.</p></Document><div class="reset-area"><div><h2>Начать с чистого листа</h2><p>Удалить сохранённые баллы и результаты на этом устройстве.</p></div><Button variant="secondary" onClick={onReset}>Начать заново</Button></div></section>; }

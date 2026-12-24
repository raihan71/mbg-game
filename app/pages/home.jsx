import {
  ArrowRight,
  ChefHat,
  Play,
  School,
  Trophy,
  Truck,
  Utensils,
} from 'lucide-react';
import { useRef } from 'react';
import { useNavigate } from 'react-router';

import { useGame } from '../components/game-provider';
import { useLocale } from '../components/locale-provider';
import ModelImage from '../components/model-image';
import Shell from '../components/shell';
import { images } from '../configs/images';
import Button from '../elements/button';
import { runPath } from '../lib/game';

export default function Home() {
  const go = useNavigate();
  const guideRef = useRef(null);
  const { game, ready } = useGame();
  const { t, formatNumber } = useLocale();
  const active = game.run && game.run.phase !== 'results';

  return (
    <Shell>
      <section
        className="game-lobby"
        style={{ '--lobby-art': `url(${images.kitchen.src})` }}
        aria-label={t('home.aria')}>
        <div className="lobby-awning" aria-hidden="true" />
        <div className="lobby-character">
          <span className="lobby-sign">
            <ChefHat aria-hidden="true" /> {t('home.sign')}
          </span>
          <ModelImage asset={images.chefPlate} className="lobby-chef" />
          <div className="lobby-logo" aria-hidden="true">
            MBG<span>ADVENTURE</span>
          </div>
          <span className="lobby-caption">{t('home.caption')}</span>
        </div>
        <div className="lobby-menu">
          <span className="eyebrow">{t('home.eyebrow')}</span>
          <h1>
            {t('home.title')}
            <br />
            <em>{t('home.titleAccent')}</em>
          </h1>
          <p>{t('home.description')}</p>
          <div className="lobby-actions">
            <Button
              disabled={!ready}
              onClick={() => go(active ? runPath(game.run) : '/mission')}>
              <Play aria-hidden="true" />{' '}
              {active ? t('home.continue', { day: game.day }) : t('home.start')}
              <ArrowRight aria-hidden="true" />
            </Button>
            {active && (
              <Button variant="soft" onClick={() => go('/mission')}>
                <ChefHat aria-hidden="true" /> {t('home.today')}
              </Button>
            )}
          </div>
          <div className="lobby-best">
            <Trophy aria-hidden="true" />
            <span>
              PERSONAL BEST
              <strong>
                {game.best ?
                  t('home.points', { value: formatNumber(game.best) })
                : t('home.bestEmpty')}
              </strong>
            </span>
          </div>
        </div>
      </section>
      <section
        className="adventure-guide"
        id="how-it-works"
        ref={guideRef}
        aria-label={t('home.guideAria')}>
        {[
          [ChefHat, '01', t('home.guide1.title'), t('home.guide1.description')],
          [
            Utensils,
            '02',
            t('home.guide2.title'),
            t('home.guide2.description'),
          ],
          [Truck, '03', t('home.guide3.title'), t('home.guide3.description')],
          [School, '04', t('home.guide4.title'), t('home.guide4.description')],
        ].map(([Icon, number, title, description]) => (
          <article key={number}>
            <span className="guide-icon">
              <Icon aria-hidden="true" />
            </span>
            <div>
              <small>{t('home.stage', { number })}</small>
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </section>
    </Shell>
  );
}

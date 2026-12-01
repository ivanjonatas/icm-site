import React, {useEffect, useId, useRef, useState} from 'react';
import {Eyebrow, Icon} from '../components/ui';

const instagram = {
  name: 'Igreja Cristã Maranata em Portugal',
  handle: '@igrejacristamaranata_portugal',
  url: 'https://www.instagram.com/igrejacristamaranata_portugal/',
};

const mediaFolder = '/images/instagram/';

type Slide = {
  src: string;
  alt: string;
  video?: boolean;
  poster?: string;
};

type Post = {
  id: string;
  title: string;
  description: string;
  slides: Slide[];
};

const posts: Post[] = [
  {
    id: 'gratidao',
    title: 'Uma palavra de gratidão.',
    description:
      'O Senhor nos honrou! Uma mensagem do Pr. Gerson Beluci.',
    slides: [
      {
        src: mediaFolder + 'video-gratidao.mp4',
        poster: mediaFolder + 'video-gratidao-capa.jpg',
        alt:
          'Palavra de gratidão do Pr. Gerson Beluci sobre Trombetas e Festas.',
        video: true,
      },
    ],
  },
  {
    id: 'trombetas-hoje',
    title: 'Trombetas e Festas 2026.',
    description:
      'Publicação «É hoje!»: o convite para o dia 28 de novembro, às 20h.',
    slides: [
      {
        src: mediaFolder + 'trombetas-hoje.jpg',
        alt:
          'É hoje! Trombetas e Festas 2026, sábado, 28 de novembro, às 20h, numa Igreja Cristã Maranata perto de si.',
      },
    ],
  },
  {
    id: 'trombetas-razoes',
    title: 'Para onde caminha o mundo?',
    description:
      'Deslize para acompanhar a série de Trombetas e Festas 2026.',
    slides: [
      {
        src: mediaFolder + 'trombetas-capa.jpg',
        alt:
          'Capa da série: razões para não perder Trombetas e Festas 2026. Para onde caminha o mundo?',
      },
      {
        src: mediaFolder + 'trombetas-razao-01.jpg',
        alt:
          'Razão 1: Deus quer falar consigo e com a sua família. Atos 16:31.',
      },
      {
        src: mediaFolder + 'trombetas-razao-02.jpg',
        alt:
          'Razão 2: compreender porque é que o mundo enfrenta uma crise de fé. Lucas 18:8.',
      },
      {
        src: mediaFolder + 'trombetas-razao-03.jpg',
        alt:
          'Razão 3: descobrir para onde a humanidade se está a encaminhar. Mateus 24:14.',
      },
      {
        src: mediaFolder + 'trombetas-razao-04.jpg',
        alt:
          'Razão 4: compreender o motivo da divisão entre os países. Mateus 24:7.',
      },
      {
        src: mediaFolder + 'trombetas-razao-05.jpg',
        alt:
          'Razão 5: conhecer as profecias bíblicas para o momento que estamos a viver. 2 Pedro 1:19.',
      },
    ],
  },
  {
    id: 'trombetas-amanha',
    title: 'Um convite para a sua família.',
    description:
      'Publicação «É amanhã!»: um registo da divulgação de Trombetas e Festas.',
    slides: [
      {
        src: mediaFolder + 'trombetas-amanha.jpg',
        alt:
          'É amanhã! Convite de Trombetas e Festas 2026 para sábado, 28 de novembro, às 20h.',
      },
    ],
  },
];

const styles = `
.icm-contact-social {
  background: var(--light, #f5f6f7);
}

.icm-contact-social__intro {
  max-width: 820px;
  margin-bottom: 36px;
}

.icm-contact-social__intro h1 {
  font-size: clamp(2.2rem, 4vw, 3.8rem);
  margin-bottom: 20px;
}

.icm-contact-social__intro p {
  max-width: 740px;
  font-size: 1.07rem;
  color: var(--muted);
  margin: 0;
}

.icm-contact-social__profile {
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 26px 30px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 18px;
  margin-bottom: 54px;
}

.icm-contact-social__avatar {
  display: grid;
  place-items: center;
  flex: 0 0 84px;
  width: 84px;
  height: 84px;
  padding: 0;
  background: var(--red);
  border-radius: 50%;

  overflow: hidden;
}

.icm-contact-social__avatar img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: none;
  border-radius: inherit;
}

.icm-contact-social__identity {
  min-width: 0;
  flex: 1;
}

.icm-contact-social__identity h2 {
  font-size: 1.35rem;
  margin: 0 0 6px;
  letter-spacing: -.025em;
}

.icm-contact-social__handle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  font-size: .92rem;
  color: #a51e60;
  font-weight: 700;
}

.icm-contact-social__handle span {
  min-width: 0;
  overflow-wrap: anywhere;
}

.icm-contact-social__handle:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.icm-contact-social__identity p {
  font-size: .85rem;
  color: var(--muted);
  margin: 7px 0 0;
}

.icm-contact-social__profile .button {
  gap: 12px;
  flex-shrink: 0;
}

.icm-contact-social__heading {
  margin-bottom: 26px;
}

.icm-contact-social__heading h2 {
  font-size: clamp(1.7rem, 2.5vw, 2.5rem);
  margin: 0 0 10px;
}

.icm-contact-social__heading p {
  margin: 0;
  color: var(--muted);
}

.icm-contact-social__posts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: start;
  gap: 20px;
}

.icm-contact-post {
  min-width: 0;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 18px;
  box-shadow: 0 8px 26px #12263a08;
}

.icm-contact-post__header {
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 64px;
  padding: 14px 15px;
  border-bottom: 1px solid var(--line);
}

.icm-contact-post__header > a {
  min-width: 0;
  font-size: .73rem;
  font-weight: 700;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.icm-contact-post__header > a:hover {
  color: var(--red);
}

.icm-contact-post__header > .icm-contact-post__avatar {
  display: block;
  width: 34px;
  height: 34px;
  flex: 0 0 34px;
  border-radius: 50%;
  object-fit: contain;
  background: #b71928;
}

.icm-contact-instagram-icon {
  display: block;
  width: 23px;
  height: 23px;
  flex: 0 0 auto;
}

.icm-contact-post__viewport {
  position: relative;
  background: #173d50;
}

.icm-contact-post__track {
  display: flex;
  width: 100%;
  aspect-ratio: 4 / 5;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-snap-type: x mandatory;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
}

.icm-contact-post__track::-webkit-scrollbar {
  display: none;
}

.icm-contact-post__track:focus-visible {
  outline-offset: -4px;
}

.icm-contact-post__slide {
  flex: 0 0 100%;
  width: 100%;
  min-width: 0;
  height: 100%;
  scroll-snap-align: start;
  scroll-snap-stop: always;
}

.icm-contact-post__image-link {
  display: block;
  width: 100%;
  height: 100%;
}

.icm-contact-post__slide img,
.icm-contact-post__slide video {
  display: block;
  width: 100%;
  height: 100%;
  max-width: 100%;
  object-fit: contain;
  object-position: center;
}

.icm-contact-post__slide video {
  background: #10232f;
}

.icm-contact-post__counter {
  position: absolute;
  top: 11px;
  right: 11px;
  padding: 4px 10px;
  background: #12263ae8;
  color: white;
  border-radius: 20px;
  font-size: .72rem;
  pointer-events: none;
}

.icm-contact-post__arrow {
  position: absolute;
  top: 50%;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  transform: translateY(-50%);
  padding: 0;
  border: 1px solid #ffffffa6;
  border-radius: 50%;
  background: #fffffff2;
  color: var(--navy);
  box-shadow: 0 3px 14px #0002;
}

.icm-contact-post__arrow:hover {
  background: #fff;
}

.icm-contact-post__arrow:disabled {
  visibility: hidden;
}

.icm-contact-post__arrow--previous {
  left: 8px;
}

.icm-contact-post__arrow--next {
  right: 8px;
}

.icm-contact-post__arrow--previous .icon {
  transform: rotate(180deg);
}

.icm-contact-post__dots {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  padding: 5px 10px 0;
  min-height: 35px;
}

.icm-contact-post__dot {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
}

.icm-contact-post__dot:after {
  content: '';
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #c9d0d5;
}

.icm-contact-post__dot[aria-current=true]:after {
  background: var(--red);
  transform: scale(1.2);
}

.icm-contact-post__body {
  padding: 20px;
}

.icm-contact-post__body small {
  display: block;
  color: var(--red);
  font-size: .67rem;
  font-weight: 700;
  letter-spacing: .08em;
  text-transform: uppercase;
  margin-bottom: 9px;
}

.icm-contact-post__body h3 {
  font-size: 1.2rem;
  margin: 0 0 10px;
}

.icm-contact-post__body p {
  font-size: .84rem;
  line-height: 1.65;
  color: var(--muted);
  margin-bottom: 15px;
}

.icm-contact-post__link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: .82rem;
  font-weight: 700;
  color: var(--red);
}

.icm-contact-post__link:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}

.icm-contact-post__link .icon {
  width: 16px;
  height: 16px;
}

.icm-contact-social__note {
  max-width: 820px;
  margin: 26px 0 0;
  color: var(--muted);
  font-size: .83rem;
}

@media (max-width: 1320px) {
  .icm-contact-social__posts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 700px) {
  .icm-contact-social__profile {
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 16px;
    padding: 22px;
    margin-bottom: 38px;
  }

  .icm-contact-social__avatar {
    flex-basis: 64px;
    width: 64px;
    height: 64px;
    padding: 0;
  
  overflow: hidden;
}

  .icm-contact-social__identity {
    flex-basis: calc(100% - 80px);
  }

  .icm-contact-social__identity h2 {
    font-size: 1.12rem;
  }

  .icm-contact-social__handle {
    font-size: .8rem;
    align-items: flex-start;
  }

  .icm-contact-social__handle .icm-contact-instagram-icon {
    width: 19px;
    height: 19px;
  }

  .icm-contact-social__profile .button {
    width: 100%;
  }

  .icm-contact-social__posts {
    grid-template-columns: minmax(0, 1fr);
    max-width: 460px;
    margin-inline: auto;
  }

  .icm-contact-post__header > a {
    font-size: .82rem;
  }

  .icm-contact-post__body {
    padding: 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .icm-contact-social * {
    scroll-behavior: auto !important;
    transition: none !important;
  }
}
`;

function InstagramIcon() {
  const id = 'icm-instagram-' + useId().replace(/:/g, '');

  return (
    <svg
      className="icm-contact-instagram-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke={`url(#${id})`}
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={id}
          x1="0"
          y1="24"
          x2="24"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#f9a13b" />
          <stop offset=".45" stopColor="#e1306c" />
          <stop offset="1" stopColor="#833ab4" />
        </linearGradient>
      </defs>

      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle
        cx="17.5"
        cy="6.5"
        r=".9"
        fill={`url(#${id})`}
        stroke="none"
      />
    </svg>
  );
}

function InstagramPost({post}: {post: Post}) {
  const track = useRef<HTMLDivElement>(null);
  const currentIndex = useRef(0);
  const [index, setIndex] = useState(0);
  const carouselId = useId();
  const multiple = post.slides.length > 1;

  function goTo(value: number) {
    const element = track.current;

    if (!element) return;

    const next = Math.max(
      0,
      Math.min(post.slides.length - 1, value)
    );

    currentIndex.current = next;
    setIndex(next);

    element.scrollTo({
      left: next * element.clientWidth,
      behavior: window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
        ? 'auto'
        : 'smooth',
    });
  }

  useEffect(() => {
    const element = track.current;

    if (!element) return;

    const videos = Array.from(
      element.querySelectorAll('video')
    );

    const pauseVideos = () => {
      videos.forEach(video => video.pause());
    };

    const onVisibilityChange = () => {
      if (document.hidden) pauseVideos();
    };

    const resize = () => {
      element.scrollTo({
        left: currentIndex.current * element.clientWidth,
        behavior: 'auto',
      });
    };

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(resize)
        : null;

    observer?.observe(element);

    if (!observer) {
      window.addEventListener('resize', resize);
    }

    document.addEventListener(
      'visibilitychange',
      onVisibilityChange
    );

    const visibility =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            entries => {
              entries.forEach(entry => {
                if (!entry.isIntersecting) {
                  (
                    entry.target as HTMLVideoElement
                  ).pause();
                }
              });
            },
            {threshold: 0.1}
          )
        : null;

    videos.forEach(video => visibility?.observe(video));

    return () => {
      observer?.disconnect();
      visibility?.disconnect();

      window.removeEventListener('resize', resize);

      document.removeEventListener(
        'visibilitychange',
        onVisibilityChange
      );

      pauseVideos();
    };
  }, [post.id]);

  useEffect(() => {
    track.current
      ?.querySelectorAll('video')
      .forEach(video => {
        const slide = video.closest('[data-slide]');

        if (
          slide?.getAttribute('data-slide') !==
          String(index)
        ) {
          video.pause();
        }
      });
  }, [index]);

  return (
    <article
      className="icm-contact-post"
      aria-labelledby={post.id + '-title'}
    >
      <header className="icm-contact-post__header">
        <img
          className="icm-contact-post__avatar"
          src="/images/instagram/logo-icm-portugal.png"
          alt="ICM Portugal"
          width="34"
          height="34"
          loading="lazy"
          decoding="async"
        />

        <a
          href={instagram.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {instagram.handle}
        </a>
      </header>

      <div className="icm-contact-post__viewport">
        <div
          ref={track}
          id={carouselId}
          className="icm-contact-post__track"
          role="group"
          aria-roledescription={
            multiple ? 'carrossel' : undefined
          }
          aria-label={post.title}
          tabIndex={multiple ? 0 : undefined}
          onScroll={event => {
            const element = event.currentTarget;

            if (!element.clientWidth) return;

            const next = Math.max(
              0,
              Math.min(
                post.slides.length - 1,
                Math.round(
                  element.scrollLeft / element.clientWidth
                )
              )
            );

            currentIndex.current = next;
            setIndex(next);
          }}
          onKeyDown={event => {
            if (
              !multiple ||
              (event.target as HTMLElement).closest('video')
            ) {
              return;
            }

            const targets: Record<string, number> = {
              ArrowLeft: index - 1,
              ArrowRight: index + 1,
              Home: 0,
              End: post.slides.length - 1,
            };

            if (!(event.key in targets)) return;

            event.preventDefault();
            goTo(targets[event.key]);
          }}
        >
          {post.slides.map((slide, position) => (
            <div
              key={slide.src}
              className="icm-contact-post__slide"
              data-slide={position}
              role="group"
              aria-label={`${position + 1} de ${
                post.slides.length
              }`}
              aria-hidden={position !== index}
            >
              {slide.video ? (
                <video
                  src={slide.src}
                  poster={slide.poster}
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={slide.alt}
                >
                  O seu navegador não suporta este vídeo.{' '}
                  <a href={slide.src}>Abrir vídeo</a>
                </video>
              ) : (
                <a
                  className="icm-contact-post__image-link"
                  href={slide.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={position === index ? 0 : -1}
                  aria-label={
                    'Ampliar imagem: ' +
                    slide.alt +
                    ' (novo separador)'
                  }
                >
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    width="1638"
                    height="2048"
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </a>
              )}
            </div>
          ))}
        </div>

        {multiple && (
          <>
            <span
              className="icm-contact-post__counter"
              aria-live="polite"
              aria-atomic="true"
            >
              {index + 1} / {post.slides.length}
            </span>

            <button
              type="button"
              className="icm-contact-post__arrow icm-contact-post__arrow--previous"
              aria-label="Imagem anterior"
              aria-controls={carouselId}
              disabled={index === 0}
              onClick={() => goTo(index - 1)}
            >
              <Icon name="arrow" />
            </button>

            <button
              type="button"
              className="icm-contact-post__arrow icm-contact-post__arrow--next"
              aria-label="Imagem seguinte"
              aria-controls={carouselId}
              disabled={index === post.slides.length - 1}
              onClick={() => goTo(index + 1)}
            >
              <Icon name="arrow" />
            </button>
          </>
        )}
      </div>

      {multiple && (
        <div
          className="icm-contact-post__dots"
          role="group"
          aria-label="Escolher imagem"
        >
          {post.slides.map((slide, position) => (
            <button
              key={slide.src}
              type="button"
              className="icm-contact-post__dot"
              aria-label={'Mostrar imagem ' + (position + 1)}
              aria-controls={carouselId}
              aria-current={
                position === index ? 'true' : undefined
              }
              onClick={() => goTo(position)}
            />
          ))}
        </div>
      )}

      <div className="icm-contact-post__body">
        <small>ICM Portugal · Instagram</small>

        <h3 id={post.id + '-title'}>{post.title}</h3>

        <p>{post.description}</p>

        <a
          className="icm-contact-post__link"
          href={instagram.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver perfil no Instagram
          <Icon name="external" />
        </a>
      </div>
    </article>
  );
}

export function Contacts() {
  return (
    <>
      <style>{styles}</style>

      <section
        className="section icm-contact-social"
        aria-labelledby="icm-contact-title"
      >
        <div className="container">
          <div className="icm-contact-social__intro">
            <Eyebrow>Instagram</Eyebrow>

            <h1 id="icm-contact-title">
              Acompanhe a Igreja em Portugal.
            </h1>

            <p>
              Para mais informações ou para entrar em contacto
              connosco, envie-nos uma mensagem pelo Instagram
              da ICM Portugal.
            </p>
          </div>

          <div className="icm-contact-social__profile">
            <div className="icm-contact-social__avatar" aria-hidden="true">
              <img
                src="/images/instagram/logo-icm-portugal.png"
                alt=""
                width="522"
                height="522"
              />
            </div>

            <div className="icm-contact-social__identity">
              <h2>{instagram.name}</h2>

              <a
                className="icm-contact-social__handle"
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon />
                <span>{instagram.handle}</span>
              </a>

              <p>
                Instagram oficial da Igreja Cristã Maranata
                em Portugal.
              </p>
            </div>

            <a
              className="button"
              href={instagram.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir o Instagram
              <Icon name="external" />
            </a>
          </div>

          <div className="icm-contact-social__heading">
            <h2>Publicações em destaque.</h2>

            <p>
              Conheça os conteúdos que partilhamos no nosso
              Instagram.
            </p>
          </div>

          <div className="icm-contact-social__posts">
            {posts.map(post => (
              <InstagramPost key={post.id} post={post} />
            ))}
          </div>

          <p className="icm-contact-social__note">
            Esta seleção reúne publicações de Trombetas e
            Festas 2026, realizado a 28 de novembro. Para
            acompanhar as novidades, ver mais publicações ou para entrar em contacto
            connosco, visite o nosso perfil no Instagram.
          </p>
        </div>
      </section>
    </>
  );
}
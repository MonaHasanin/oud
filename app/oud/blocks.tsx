import type { CSSProperties, ReactNode } from 'react';
import { useTranslation } from '@salla.sa/twilight-theme-engine/i18n';
import { FixedProducts } from '../components/home/FixedProducts';
import { ProductsSlider } from '../components/home/ProductsSlider';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import type { ProductsListSource } from '@salla.sa/twilight-theme-engine/api/product';
import { type Data, text, list, url, choice, range, ids } from './model';
type Props = { data: Data };
function useCopy() { const { locale } = useTranslation(); const lang=locale==='ar'?'ar':'en'; return { lang, t:(v:unknown)=>text(v,lang) }; }
function Media({src,alt='',className='',priority=false}:{src:unknown;alt?:string;className?:string;priority?:boolean}) { const path=url(src); return path ? <img className={className} src={path} alt={alt} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} decoding="async" width="1000" height="1250"/> : <div className={`oud-art ${className}`} aria-hidden="true"><span>✧</span></div>; }
function Action({href,label,secondary=false}:{href:unknown;label:string;secondary?:boolean}) { const h=url(href); return h&&label?<Link className={`oud-btn${secondary?' oud-btn--outline':''}`} to={h}>{label}<span aria-hidden="true">↗</span></Link>:null; }
function Section({data,children,kind=''}:{data:Data;children:ReactNode;kind?:string}) { const {t}=useCopy(); if(data.active===false)return null; return <section className={`oud-section oud-${kind} oud-tone-${choice(data.tone,'light')}`} style={{'--oud-section-space':`${range(data.spacing,24,112,72)}px`} as CSSProperties}><div className="oud-container">{(t(data.eyebrow)||t(data.title)||t(data.description))&&<header className="oud-heading">{t(data.eyebrow)&&<p className="oud-kicker">{t(data.eyebrow)}</p>}{t(data.title)&&<h2>{t(data.title)}</h2>}{t(data.description)&&<p>{t(data.description)}</p>}</header>}{children}</div></section>; }
export function Hero({data}:Props) { const {t,lang}=useCopy(); if(data.active===false)return null; const desktop=url(data.desktop),mobile=url(data.mobile); return <section className={`oud-hero oud-align-${choice(data.align,'start')}`} style={{'--oud-hero-height':`${range(data.height,440,760,600)}px`,'--oud-overlay':range(data.overlay,0,80,42)/100} as CSSProperties}><div className="oud-hero-media">{desktop||mobile?<picture>{mobile&&<source media="(max-width: 640px)" srcSet={mobile}/>}<img src={desktop||mobile} alt={t(data.alt)} width="1920" height="1080" fetchPriority="high" decoding="async"/></picture>:<div className="oud-art oud-hero-art" aria-hidden="true"><span>✧</span></div>}</div><div className="oud-hero-content oud-container"><div><p className="oud-kicker">{t(data.eyebrow)||'OUD SIGNATURE'}</p><h1>{t(data.title)||(lang==='ar'?'أصالة العود.. وفخامة التفاصيل':'The essence of oud')}</h1>{t(data.description)&&<p className="oud-hero-copy">{t(data.description)}</p>}<div className="oud-actions"><Action href={data.primary_url} label={t(data.primary_label)}/><Action href={data.secondary_url} label={t(data.secondary_label)} secondary/></div></div></div><span aria-hidden="true" className="oud-hero-index">01 — SIGNATURE</span></section>; }
function Tiles({data,kind}:{data:Data;kind:string}) { const {t}=useCopy(); const items=list(data.items).filter(i=>t(i.title)&&url(i.link)); if(!items.length)return null; return <Section data={data} kind={kind}><div className={`oud-tiles ${choice(data.layout,'grid')==='slider'?'oud-scroll':''}`} style={{'--oud-columns':range(data.columns,2,6,3)} as CSSProperties}>{items.map((i,k)=><Link className="oud-tile" key={k} to={url(i.link)}><Media src={i.image} alt={t(i.alt)||t(i.title)}/><div className="oud-tile-body"><span className="oud-tile-no">{String(k+1).padStart(2,'0')}</span><h3>{t(i.title)}</h3>{t(i.description)&&<p>{t(i.description)}</p>}<span className="oud-arrow" aria-hidden="true">↗</span></div></Link>)}</div></Section>; }
export const Categories=({data}:Props)=><Tiles data={data} kind="categories"/>;
export const Gifts=({data}:Props)=><Tiles data={data} kind="gifts"/>;
export const Journal=({data}:Props)=><Tiles data={data} kind="journal"/>;
export function Story({data}:Props) { const {t}=useCopy(); if(data.active===false||!t(data.title))return null; return <section className={`oud-section oud-story oud-tone-${choice(data.tone,'light')}`} style={{'--oud-section-space':`${range(data.spacing,24,112,72)}px`} as CSSProperties}><div className={`oud-container oud-split ${choice(data.layout,'image-start')==='image-end'?'oud-reverse':''}`}><Media src={data.image} alt={t(data.alt)}/><div className="oud-story-copy"><p className="oud-kicker">{t(data.eyebrow)}</p><h2>{t(data.title)}</h2><p className="oud-prose">{t(data.description)}</p><Action href={data.link} label={t(data.button)}/></div></div></section>; }
export function Guide({data}:Props) { const {t}=useCopy(); const items=list(data.items).filter(i=>t(i.title)&&url(i.link)); if(!items.length)return null; return <Section data={data} kind="guide"><div className="oud-guide-grid">{items.map((i,k)=><Link to={url(i.link)} key={k}><span className="oud-guide-number">0{k+1}</span><div><h3>{t(i.title)}</h3><p>{t(i.description)}</p></div><span aria-hidden="true">↗</span></Link>)}</div></Section>; }
export function Trust({data}:Props) { const {t}=useCopy(); const items=list(data.items).filter(i=>t(i.title)); if(!items.length)return null; return <Section data={data} kind="trust"><div className="oud-trust-grid">{items.map((i,k)=><div key={k}><span aria-hidden="true" className="oud-trust-icon">✧</span><h3>{t(i.title)}</h3><p>{t(i.description)}</p></div>)}</div></Section>; }
export function Faq({data}:Props) { const {t}=useCopy(); const items=list(data.items).filter(i=>t(i.question)&&t(i.answer)); if(!items.length)return null; return <Section data={data} kind="faq"><div className="oud-faq-list">{items.map((i,k)=><details key={k}><summary>{t(i.question)}<span aria-hidden="true">+</span></summary><p>{t(i.answer)}</p></details>)}</div></Section>; }
export function Video({data}:Props) { const {t}=useCopy(); const src=url(data.video); if(!src)return null; return <Section data={data} kind="video"><video controls playsInline preload="none" poster={url(data.poster)||undefined} aria-label={t(data.title)} src={src}/>{t(data.transcript)&&<p className="oud-prose">{t(data.transcript)}</p>}</Section>; }
export function Products({data}:Props) {
  const {t}=useCopy();
  if(data.active===false)return null;
  const raw=choice(data.source,'latest');
  const allowed: ProductsListSource[]=['latest','sales','top-rated','categories','selected'];
  const source=allowed.find(s=>s===raw) ?? 'latest';
  const source_value=source==='categories'?ids(data.category_ids):source==='selected'?ids(data.product_ids):undefined;
  if ((source==='categories'||source==='selected')&&!source_value?.length) return null;
  const props={data:{products:{source,source_value},title:t(data.title),display_all_url:url(data.link)||undefined,limit:Math.round(range(data.limit,4,30,10)),position:typeof data.position==='number'?data.position:undefined}};
  return <div className="oud-section oud-native-products oud-container" style={{'--oud-product-cols':Math.round(range(data.columns,2,6,5))} as CSSProperties}>{t(data.eyebrow)&&<p className="oud-kicker">{t(data.eyebrow)}</p>}{choice(data.layout,'grid')==='slider'?<ProductsSlider {...props}/>:<FixedProducts {...props}/>}</div>;
}
export function Reviews({data}:Props) {
  const {t}=useCopy(); const items=list(data.items).filter(i=>t(i.quote));
  if(!items.length)return null;
  return <Section data={data} kind="reviews"><div className="oud-reviews-grid">{items.map((i,k)=><figure key={k}><blockquote>{t(i.quote)}</blockquote>{t(i.name)&&<figcaption>{t(i.name)}</figcaption>}</figure>)}</div></Section>;
}
export const Mosaic=({data}:Props)=><Tiles data={data} kind="mosaic"/>;
export const QuickNav=({data}:Props)=><Tiles data={data} kind="quicknav"/>;
export const Collection=({data}:Props)=><Tiles data={data} kind="collection"/>;
export const Personal=({data}:Props)=><Story data={data}/>;
export const oudBlocks={ 'oud-mosaic':Mosaic,'oud-quicknav':QuickNav,'oud-collection':Collection,'oud-personal':Personal,'oud-hero':Hero,'oud-categories':Categories,'oud-products':Products,'oud-story':Story,'oud-gifts':Gifts,'oud-guide':Guide,'oud-trust':Trust,'oud-faq':Faq,'oud-journal':Journal,'oud-video':Video,'oud-reviews':Reviews };
export const oudBlockConfig=Object.fromEntries(Object.keys(oudBlocks).map(k=>[k,{className:`s-block oud-block ${k}-wrapper`,height:k==='oud-hero'?'clamp(440px, 48vw, 600px)':k==='oud-trust'?'200px':'clamp(300px, 34vw, 520px)'}]));

import { useEffect, useRef, useState } from 'react';
import { ICONS, type IconEntry } from '../icons';
import { PACKAGES, type Framework } from '../site';
import { useClipboard } from '../useClipboard';
import { iconUrl } from './IconCard';

type Props = { framework: Framework; initialSize: number };
type Sizes = Record<Framework, Record<string, number>>;

export function Playground(props: Props) {
  const [name, setName] = useState('');
  useEffect(() => {
    const sync = () => setName(location.hash.startsWith('#icon/') ? location.hash.slice(6) : '');
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const entry = ICONS.find(icon => icon.colorIcon === name || icon.monoIcon === name);
  return entry ? <Editor key={entry.key} {...props} entry={entry} name={name} /> : null;
}

function Editor({ framework, initialSize, entry, name }: Props & { entry: IconEntry; name: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [size, setSize] = useState(initialSize);
  const [color, setColor] = useState('#265f42');
  const [dark, setDark] = useState(name === 'MaskanIcon');
  const [named, setNamed] = useState(true);
  const [persian, setPersian] = useState(false);
  const t = (en: string, fa: string) => persian ? fa : en;
  const [format, setFormat] = useState(framework);
  const [sizes, setSizes] = useState<Sizes>();
  const [source, setSource] = useState<{ name: string; svg: string }>();
  const { copy, message } = useClipboard();
  const mono = name === entry.monoIcon;
  const tint = mono && name !== 'MaskanIcon';

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    fetch(`${import.meta.env.BASE_URL}icons/sizes.json`).then(r => r.json()).then(setSizes).catch(() => {});
    return () => element.close();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch(iconUrl(name), { signal: controller.signal }).then(async response => {
      if (!response.ok) throw new Error('SVG unavailable');
      const svg = await response.text();
      if (!controller.signal.aborted) setSource({ name, svg });
    }).catch(() => {
      if (!controller.signal.aborted) setSource({ name, svg: '' });
    });
    return () => controller.abort();
  }, [name]);

  const label = entry.displayName;
  const attrs = named ? `role="img" aria-label="${label.replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"` : 'aria-hidden="true"';
  const svg = source?.name === name ? source.svg.replace(/<svg\b[^>]*>/, root =>
    root.replace(/ (?:width|height|fill)="[^"]*"/g, '').slice(0, -1) +
    ` width="${size}" height="${size}" ${attrs}${tint ? ` fill="${color}"` : ''}>`) : '';
  const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  const statement = `import { ${name} } from '${PACKAGES[format]}';`;
  const props = (tint ? ` color="${color}"` : '') + (named ? ` title="${label}"` : '');
  const code = format === 'React'
    ? `${statement}\n\nexport default function Logo() {\n  return <${name} size={${size}}${props} />;\n}`
    : format === 'Vue'
      ? `<script setup>\n${statement}\n</script>\n\n<template>\n  <${name} :size="${size}"${props} />\n</template>`
      : `${statement}\n\nconst { viewBox, content } = ${name};\nconst svg = \`<svg xmlns="http://www.w3.org/2000/svg"\n  xmlns:xlink="http://www.w3.org/1999/xlink"\n  viewBox="\${viewBox}" width="${size}" height="${size}"\n  ${attrs}${tint ? ` fill="${color}"` : ''}>\${content}</svg>\`;`;

  return <dialog ref={dialog} className="editor" aria-labelledby="editor-title" lang={t('en', 'fa')} dir={t('ltr', 'rtl')}
    onCancel={event => { event.preventDefault(); location.hash = 'icons'; }}>
    <div className="editor-line"><h2 id="editor-title" lang="en">{label}</h2>
      <button lang={t('fa', 'en')} onClick={() => setPersian(!persian)}>{t('فارسی', 'English')}</button>
      <a href="#icons">{t('Close', 'بستن')} ×</a></div>
    <div className="editor-layout">
      <div className={dark ? 'preview dark' : 'preview'}>
        {svg ? <img src={url} alt={named ? label : ''} width={size} height={size} /> :
          <span role="status">{source?.name === name ? t('Unable to load icon', 'خطا در بارگیری') : t('Loading…', 'در حال بارگیری…')}</span>}
      </div>
      <div className="controls">
        <div className="editor-line">
          {entry.monoIcon && <a href={`#icon/${mono ? entry.colorIcon : entry.monoIcon}`}
            onClick={() => setDark(!mono && entry.monoIcon === 'MaskanIcon')}>{mono ? t('Use color', 'نسخه رنگی') : t('Use mono', 'نسخه تک‌رنگ')}</a>}
          <label><input type="checkbox" checked={dark} onChange={e => setDark(e.target.checked)} /> {t('Dark preview', 'زمینه تیره')}</label>
        </div>
        <label className="editor-line">{t('Size', 'اندازه')} · {size}px<input type="range" min="16" max="160" step="4" value={size}
          onChange={e => setSize(Number(e.target.value))} /></label>
        {tint ? <label className="editor-line">{t('Tint', 'رنگ')} · {color}<input type="color" value={color}
          onChange={e => setColor(e.target.value)} /></label> :
          <span>{mono ? t('White reverse logo for dark backgrounds', 'نشان سفید برای زمینه تیره') : t('Original brand colors', 'رنگ اصلی نشان')}</span>}
        <label><input type="checkbox" checked={named} onChange={e => setNamed(e.target.checked)} /> {t('Accessible name', 'نام برای صفحه‌خوان')}</label>
      </div>
    </div>
    <div className="editor-line">
      <div className="toggle-group" role="group" aria-label={t('Code format', 'قالب کد')}>
        {(Object.keys(PACKAGES) as Framework[]).map(key => <button key={key} aria-pressed={format === key}
          onClick={() => setFormat(key)}>{key}</button>)}
      </div>
      {sizes && <small>{sizes[format][name].toLocaleString(t('en-US', 'fa-IR'))} {t('B gzip · esbuild, framework excluded', 'بایت gzip · بدون فریم‌ورک')}</small>}
    </div>
    <pre dir="ltr" tabIndex={0}><code>{code}</code></pre>
    <div className="editor-line">
      <button className="primary-button" onClick={() => void copy(code)}>{t('Copy code', 'کپی کد')}</button>
      <button disabled={!svg} onClick={() => void copy(svg)}>{t('Copy SVG', 'کپی SVG')}</button>
      {svg && <a download={`${name}.svg`} href={url}>{t('Download SVG', 'دانلود SVG')}</a>}
    </div>
    <div role="status">{message && t(message, message.startsWith('Copied') ? 'کپی شد.' : 'کپی امکان‌پذیر نیست.')}</div>
  </dialog>;
}

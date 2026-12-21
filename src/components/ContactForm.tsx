'use client';

import { useEffect, useState } from 'react';
import { FORMSUBMIT_ID } from '@/content/contact';

/**
 * 問い合わせフォーム。送信は FormSubmit（https://formsubmit.co）経由で、本人のメールに届く。
 * サイトに書くのは英数字の別名だけで、メールアドレスは出ない。
 */
const KEY = FORMSUBMIT_ID;
export const KINDS = ['新規事業', '講演', '取材', '執筆', '顧問', 'その他'] as const;
/** 英語版の用件（日本語の用件と同じ並び） */
const KINDS_EN = ['Business development', 'Speaking', 'Media interview', 'Writing', 'Advisory', 'Other'] as const;

/** 画面の言葉（日本語・英語） */
const T = {
  ja: {
    done: '送信しました。', doneP: 'お問い合わせありがとうございます。内容を確認のうえ、ご連絡いたします。',
    kind: 'ご用件', org: '会社名・団体名', name: 'お名前', email: 'メールアドレス', tel: '電話番号', body: 'お問い合わせ内容',
    confirmLead: 'この内容で送信します。よろしければ「送信する」を押してください。', err: '送信できませんでした。時間をおいて、もう一度お試しください。',
    back: '← 入力に戻る', send: '送信する', sending: '送信中…', req: '必須', opt: '任意', check: '入力内容を確認する →', notReady: 'ただいま送信の準備中です。',
    ph: 'ご依頼の内容、日程、場所・形式（会場／オンライン）などをお書きください。',
  },
  en: {
    done: 'Thank you.', doneP: 'Your message has been sent. We will review it and get back to you.',
    kind: 'Inquiry type', org: 'Organization', name: 'Name', email: 'Email', tel: 'Phone', body: 'Message',
    confirmLead: 'Please check your message, then press “Send”.', err: 'Your message could not be sent. Please try again later.',
    back: '← Edit', send: 'Send', sending: 'Sending…', req: 'Required', opt: 'Optional', check: 'Review message →', notReady: 'The form is not available yet.',
    ph: 'Please describe your request, preferred dates, and the format (in person / online).',
  },
};

type State = 'input' | 'confirm' | 'sending' | 'done' | 'error';

export function ContactForm({ lang = 'ja' }: { lang?: 'ja' | 'en' }) {
  const t = T[lang];
  const kinds: readonly string[] = lang === 'en' ? KINDS_EN : KINDS;
  const [kind, setKind] = useState<string>(kinds[0]);
  const [v, setV] = useState({ org: '', name: '', email: '', tel: '', body: '' });
  const [state, setState] = useState<State>('input');

  // トップの「講演」「取材」などから来たときは、その種類を選んでおく
  useEffect(() => {
    const k = new URLSearchParams(window.location.search).get('type');
    if (k && kinds.includes(k)) setKind(k);
  }, [kinds]);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });

  const send = async () => {
    setState('sending');
    try {
      const r = await fetch(`https://formsubmit.co/ajax/${KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(
          lang === 'en'
            ? {
                _subject: `【加藤浩晃サイト・英語】${kind} inquiry (${v.name})`,
                _template: 'table',
                _captcha: 'false',
                _replyto: v.email,
                言語: '英語のページから',
                種類: kind,
                会社名_団体名: v.org,
                お名前: v.name,
                メールアドレス: v.email,
                電話番号: v.tel,
                お問い合わせ内容: v.body,
              }
            : {
                _subject: `【加藤浩晃サイト】${kind}のお問い合わせ（${v.name}様）`,
                _template: 'table',
                _captcha: 'false',
                _replyto: v.email,
                種類: kind,
                会社名_団体名: v.org,
                お名前: v.name,
                メールアドレス: v.email,
                電話番号: v.tel,
                お問い合わせ内容: v.body,
              },
        ),
      });
      const j = await r.json();
      setState(j.success === true || j.success === 'true' ? 'done' : 'error');
    } catch {
      setState('error');
    }
  };

  if (state === 'done')
    return (
      <div className="cf-done">
        <b>{t.done}</b>
        <p>{t.doneP}</p>
      </div>
    );

  const rows: [string, string][] = [
    [t.kind, kind],
    [t.org, v.org || '—'],
    [t.name, v.name],
    [t.email, v.email],
    [t.tel, v.tel || '—'],
    [t.body, v.body],
  ];

  if (state === 'confirm' || state === 'sending' || state === 'error')
    return (
      <div className="cf">
        <p className="cf-lead">{t.confirmLead}</p>
        <dl className="cf-confirm">
          {rows.map(([k, x]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{x}</dd>
            </div>
          ))}
        </dl>
        {state === 'error' && <p className="cf-err">{t.err}</p>}
        <div className="cf-btns">
          <button type="button" className="cf-back" onClick={() => setState('input')}>
            {t.back}
          </button>
          <button type="button" className="cf-send" onClick={send} disabled={state === 'sending'}>
            {state === 'sending' ? t.sending : t.send}
          </button>
        </div>
      </div>
    );

  return (
    <form
      className="cf"
      onSubmit={(e) => {
        e.preventDefault();
        setState('confirm');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
    >
      <fieldset className="cf-kinds">
        <legend>{t.kind}</legend>
        {kinds.map((k) => (
          <label key={k} className={kind === k ? 'on' : ''}>
            <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} />
            {k}
          </label>
        ))}
      </fieldset>
      <label className="cf-f">
        <span>
          {t.org}<em className="opt">{t.opt}</em>
        </span>
        <input value={v.org} onChange={set('org')} autoComplete="organization" />
      </label>
      <label className="cf-f">
        <span>
          {t.name}<em>{t.req}</em>
        </span>
        <input value={v.name} onChange={set('name')} required autoComplete="name" />
      </label>
      <label className="cf-f">
        <span>
          {t.email}<em>{t.req}</em>
        </span>
        <input type="email" value={v.email} onChange={set('email')} required autoComplete="email" />
      </label>
      <label className="cf-f">
        <span>
          {t.tel}<em className="opt">{t.opt}</em>
        </span>
        <input type="tel" value={v.tel} onChange={set('tel')} autoComplete="tel" />
      </label>
      <label className="cf-f">
        <span>
          {t.body}<em>{t.req}</em>
        </span>
        <textarea value={v.body} onChange={set('body')} required rows={8} placeholder={t.ph} />
      </label>
      {KEY ? (
        <button type="submit" className="cf-send">
          {t.check}
        </button>
      ) : (
        <p className="cf-err">{t.notReady}</p>
      )}
    </form>
  );
}

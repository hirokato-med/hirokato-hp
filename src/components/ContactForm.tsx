'use client';

import { useEffect, useState } from 'react';
import { WEB3FORMS_KEY } from '@/content/contact';

/**
 * 問い合わせフォーム。送信は Web3Forms（https://web3forms.com）経由で、本人のメールに届く。
 * アクセスキーは公開してよい種類のキー（送り先のメールアドレスはサイトに出ない）。
 */
const KEY = WEB3FORMS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '';
export const KINDS = ['講演', '取材', '執筆', '顧問', 'その他'] as const;

type State = 'input' | 'confirm' | 'sending' | 'done' | 'error';

export function ContactForm() {
  const [kind, setKind] = useState<string>('講演');
  const [v, setV] = useState({ org: '', name: '', email: '', tel: '', body: '' });
  const [state, setState] = useState<State>('input');

  // トップの「講演」「取材」などから来たときは、その種類を選んでおく
  useEffect(() => {
    const k = new URLSearchParams(window.location.search).get('type');
    if (k && (KINDS as readonly string[]).includes(k)) setKind(k);
  }, []);

  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });

  const send = async () => {
    setState('sending');
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: KEY,
          subject: `【加藤浩晃サイト】${kind}のお問い合わせ（${v.name}様）`,
          from_name: '加藤浩晃 オフィシャルサイト',
          replyto: v.email,
          種類: kind,
          会社名_団体名: v.org,
          お名前: v.name,
          メールアドレス: v.email,
          電話番号: v.tel,
          お問い合わせ内容: v.body,
        }),
      });
      const j = await r.json();
      setState(j.success ? 'done' : 'error');
    } catch {
      setState('error');
    }
  };

  if (state === 'done')
    return (
      <div className="cf-done">
        <b>送信しました。</b>
        <p>お問い合わせありがとうございます。内容を確認のうえ、ご連絡いたします。</p>
      </div>
    );

  const rows: [string, string][] = [
    ['ご用件', kind],
    ['会社名・団体名', v.org || '—'],
    ['お名前', v.name],
    ['メールアドレス', v.email],
    ['電話番号', v.tel || '—'],
    ['お問い合わせ内容', v.body],
  ];

  if (state === 'confirm' || state === 'sending' || state === 'error')
    return (
      <div className="cf">
        <p className="cf-lead">この内容で送信します。よろしければ「送信する」を押してください。</p>
        <dl className="cf-confirm">
          {rows.map(([k, x]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{x}</dd>
            </div>
          ))}
        </dl>
        {state === 'error' && <p className="cf-err">送信できませんでした。時間をおいて、もう一度お試しください。</p>}
        <div className="cf-btns">
          <button type="button" className="cf-back" onClick={() => setState('input')}>
            ← 入力に戻る
          </button>
          <button type="button" className="cf-send" onClick={send} disabled={state === 'sending'}>
            {state === 'sending' ? '送信中…' : '送信する'}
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
        <legend>ご用件</legend>
        {KINDS.map((k) => (
          <label key={k} className={kind === k ? 'on' : ''}>
            <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} />
            {k}
          </label>
        ))}
      </fieldset>
      <label className="cf-f">
        <span>
          会社名・団体名<em className="opt">任意</em>
        </span>
        <input value={v.org} onChange={set('org')} autoComplete="organization" />
      </label>
      <label className="cf-f">
        <span>
          お名前<em>必須</em>
        </span>
        <input value={v.name} onChange={set('name')} required autoComplete="name" />
      </label>
      <label className="cf-f">
        <span>
          メールアドレス<em>必須</em>
        </span>
        <input type="email" value={v.email} onChange={set('email')} required autoComplete="email" />
      </label>
      <label className="cf-f">
        <span>
          電話番号<em className="opt">任意</em>
        </span>
        <input type="tel" value={v.tel} onChange={set('tel')} autoComplete="tel" />
      </label>
      <label className="cf-f">
        <span>
          お問い合わせ内容<em>必須</em>
        </span>
        <textarea value={v.body} onChange={set('body')} required rows={8} placeholder="ご依頼の内容、日程、場所・形式（会場／オンライン）などをお書きください。" />
      </label>
      {KEY ? (
        <button type="submit" className="cf-send">
          入力内容を確認する →
        </button>
      ) : (
        <p className="cf-err">ただいま送信の準備中です。</p>
      )}
    </form>
  );
}

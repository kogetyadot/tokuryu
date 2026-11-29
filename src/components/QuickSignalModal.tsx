import React from 'react';
import { formatYen } from '../sim/districts';
import type { NewsItem, PhoneMessage } from '../types/game';
import {
  AuditSearchIcon,
  BurnerPhoneIcon,
  CheckIcon,
  CloseIcon,
  CutOffBladeIcon,
  RadioNewsIcon,
} from './Icons';

interface QuickSignalModalProps {
  message: PhoneMessage;
  linkedNews?: NewsItem;
  cash: number;
  auditCost: number;
  onAudit: (msgId: string) => void;
  onConfront: (msgId: string, action: 'reclaim' | 'cut_off' | 'overlook') => void;
  onResolveChoice: (msgId: string, choiceId: string) => void;
  onOpenFullInbox: () => void;
  onClose: () => void;
}

/**
 * Tabloid-style instant decision card popped directly over the 3D city
 * when tapping a Live Incoming Call or Discrepancy banner — eliminates
 * digging through inbox lists during peak human-drama moments.
 */
export const QuickSignalModal: React.FC<QuickSignalModalProps> = ({
  message,
  linkedNews,
  cash,
  auditCost,
  onAudit,
  onConfront,
  onResolveChoice,
  onOpenFullInbox,
  onClose,
}) => {
  const isDilemma = Boolean(message.choices && message.choices.length > 0 && !message.resolved);
  const canAudit =
    !message.audited &&
    (message.type === 'report' || Boolean(message.containsLie)) &&
    !(message.resolved && Boolean(message.choices?.length));
  const canConfront = Boolean(
    message.audited &&
      message.containsLie &&
      !message.confronted &&
      !(message.resolved && Boolean(message.choices?.length))
  );

  const primaryConfrontLabel =
    message.lieType === 'coverup'
      ? '隠蔽を詰問・隠滅阻止'
      : message.lieType === 'skimming'
      ? `中抜き回収・詰問${
          message.skimmedAmount ? ` (+${formatYen(message.skimmedAmount)})` : ''
        }`
      : '虚偽を詰問・追及';

  return (
    <div
      className="modal-backdrop quick-signal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="緊急着信・即決カード"
      data-testid="quick-signal-modal"
    >
      <div
        className={`quick-signal-card ${isDilemma ? 'tone-crimson' : 'tone-amber'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Slanted Ribbon Header */}
        <div className="qs-header">
          <div className="qs-kicker mono-num">
            <span className="live-call-dot" aria-hidden="true" />
            <span>
              {isDilemma ? 'URGENT CALL // 緊急決断' : 'SIGNAL CHECK // 報告照合'}
            </span>
          </div>
          <div className="qs-header-actions">
            <button
              type="button"
              className="qs-inbox-link"
              onClick={onOpenFullInbox}
              title="暗号端末の全履歴を開く"
            >
              <BurnerPhoneIcon size={12} />
              <span>端末履歴</span>
            </button>
            <button
              type="button"
              className="drawer-close-btn"
              onClick={onClose}
              aria-label="閉じる"
            >
              <CloseIcon size={15} />
            </button>
          </div>
        </div>

        {/* Hero Portrait + Subject */}
        <div className="qs-hero">
          {message.senderPortrait && (
            <img
              src={message.senderPortrait}
              alt={message.senderName}
              className="qs-portrait"
            />
          )}
          <div className="qs-hero-copy">
            <div className="qs-sender-row">
              <strong>{message.senderName}</strong>
              {message.senderRole && <span className="qs-role">{message.senderRole}</span>}
            </div>
            <h3 className="qs-subject">{message.subject}</h3>
          </div>
        </div>

        {/* Message Speech Box */}
        <div className="qs-body">{message.body}</div>

        {/* Linked News Contradiction Signal */}
        {linkedNews && (
          <div className="qs-news-box">
            <div className="qs-news-tag">
              <RadioNewsIcon size={13} />
              <span>海湾ニュース報道との照合</span>
            </div>
            <strong>{linkedNews.headline}</strong>
            <span>{linkedNews.subhead}</span>
          </div>
        )}

        {/* Audit Result Box */}
        {message.audited && (
          <div className={`audit-result-box${message.containsLie ? ' lie-found' : ''}`}>
            <div className="qs-audit-head">
              <span>裏取り結果</span>
              <span
                className="stamp-inline"
                style={{
                  color: message.containsLie ? 'var(--crimson-bright)' : 'var(--teal-bright)',
                }}
              >
                {message.containsLie ? '虚偽報告を検出！' : '報告一致'}
              </span>
            </div>
            <div style={{ fontSize: 12, lineHeight: 1.5 }}>{message.auditResultText}</div>
          </div>
        )}

        {/* Action Zone */}
        <div className="qs-actions">
          {canAudit && (
            <button
              type="button"
              className="btn-noir btn-teal qs-big-btn"
              disabled={cash < auditCost}
              onClick={() => onAudit(message.id)}
            >
              <AuditSearchIcon size={16} />
              <span>裏取り調査を実行（{formatYen(auditCost)}）</span>
            </button>
          )}

          {canConfront && (
            <div className="confront-actions">
              <button
                type="button"
                className="btn-noir btn-amber confront-btn"
                onClick={() => {
                  onConfront(message.id, 'reclaim');
                  onClose();
                }}
              >
                <span style={{ fontWeight: 800 }}>{primaryConfrontLabel}</span>
                <span className="mono-num confront-meta">
                  {message.lieType === 'coverup'
                    ? '捜査線-4% / 統制+6 / 忠誠-10'
                    : '統制+6 / 忠誠-10'}
                </span>
              </button>
              <button
                type="button"
                className="btn-noir btn-crimson confront-btn"
                onClick={() => {
                  onConfront(message.id, 'cut_off');
                  onClose();
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 800 }}>
                  <CutOffBladeIcon size={14} />
                  <span>トカゲの尻尾切り（切り捨て）</span>
                </span>
                <span className="mono-num confront-meta">捜査線大幅減 / 絶縁</span>
              </button>
              <button
                type="button"
                className="btn-noir confront-btn"
                onClick={() => {
                  onConfront(message.id, 'overlook');
                  onClose();
                }}
              >
                <span style={{ fontWeight: 800 }}>黙認して泳がせる（弱みを掌握）</span>
                <span className="mono-num confront-meta">
                  尻尾切り時 捜査線追加-12% / 忠誠+4・統制-4
                </span>
              </button>
            </div>
          )}

          {isDilemma && message.choices && (
            <div className="choice-list">
              {message.choices.map((ch) => {
                const cannotAfford = Boolean(ch.cost && cash < ch.cost);
                const btnTone =
                  ch.tone === 'ruthless'
                    ? 'btn-crimson'
                    : ch.tone === 'generous'
                    ? 'btn-teal'
                    : 'btn-amber';
                return (
                  <button
                    key={ch.id}
                    type="button"
                    disabled={cannotAfford}
                    className={`btn-noir ${btnTone} choice-btn`}
                    onClick={() => {
                      onResolveChoice(message.id, ch.id);
                      onClose();
                    }}
                  >
                    <span style={{ fontWeight: 800, fontSize: 13 }}>{ch.label}</span>
                    <span style={{ fontSize: 11, opacity: 0.88 }}>
                      {ch.hint}
                      {cannotAfford ? '（資金不足）' : ''}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {!canAudit && !canConfront && !isDilemma && (
            <button
              type="button"
              className="btn-noir btn-amber qs-big-btn"
              onClick={onClose}
            >
              <CheckIcon size={15} />
              <span>確認した・街へ戻る</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

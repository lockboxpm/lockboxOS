import React from 'react';
import type { PanelType } from '../../types';
import { PROFESSOR_NOTES, ConstantCtaBand } from './ConstantData';

interface ConstantNotesPageProps {
  onNavigate: (panel: PanelType) => void;
}

const ConstantNotesPage: React.FC<ConstantNotesPageProps> = ({ onNavigate }) => {
  return (
    <div className="c-editorial">
      <section className="c-intro">
        <div className="c-wrap">
          <div className="c-tag">The Professor</div>
          <h1>The Professor’s Notes</h1>
          <p className="c-lead">
            Short worked examples from finance and operations. The numbers are illustrative.
          </p>
        </div>
      </section>

      <section className="c-block relative overflow-hidden">
        <img src="/pi_alpha.png" alt="" aria-hidden="true" className="c-pi-watermark" />
        <div className="c-wrap relative z-10">
          {PROFESSOR_NOTES.map((note, idx) => (
            <details key={note.title} className="c-details" open={idx === 0}>
              <summary>{note.title}</summary>
              <p>{note.scenario}</p>
              <p className="c-math">{note.formula}</p>
              <p>{note.takeaway}</p>
              <p>
                <a
                  href="/intake"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(note.nextStepPanel);
                  }}
                  className="c-link"
                >
                  {note.nextStepLabel}
                </a>
              </p>
            </details>
          ))}
        </div>
      </section>

      <ConstantCtaBand onNavigate={onNavigate} />
    </div>
  );
};

export default ConstantNotesPage;
